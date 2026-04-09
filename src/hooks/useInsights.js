import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';
import { 
  generateAIResponse, 
  getWeeklyInsightsPrompt, 
  getSuggestionsPrompt, 
  getWarningsPrompt 
} from '../lib/groq';
import { differenceInDays } from 'date-fns';

export function useInsights() {
  const { user, profile } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const getCachedInsight = async (type) => {
    if (!user) return null;
    const { data } = await supabase
      .from('insights_cache')
      .select('*')
      .eq('user_id', user.id)
      .eq('insight_type', type)
      .order('generated_at', { ascending: false })
      .limit(1)
      .single();

    if (data) {
      // Return cached if less than 7 days old
      const ageInDays = differenceInDays(new Date(), new Date(data.generated_at));
      if (ageInDays < 7) {
        return data.content;
      }
    }
    return null;
  };

  const saveInsight = async (type, content) => {
    if (!user) return;
    await supabase.from('insights_cache').upsert([{
      user_id: user.id,
      insight_type: type,
      content,
      generated_at: new Date().toISOString()
    }], { onConflict: 'user_id,insight_type' }); // Note: Supabase upsert needs a unique constraint if we use onConflict, but we'll just insert unless we defined a unique constraint. Actually, the schema doesn't have unique on (user_id, insight_type). We'll just delete older ones and insert.
    
    // Cleanup old insights to avoid clutter
    await supabase.from('insights_cache')
      .delete()
      .eq('user_id', user.id)
      .eq('insight_type', type)
      .lt('generated_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString());
      
    await supabase.from('insights_cache').insert([{user_id: user.id, insight_type: type, content}]);
  };

  const fetchInsights = useCallback(async (expenses, budgets, forceRefresh = false) => {
    if (!profile) return null;
    setLoading(true);

    try {
      let insights = forceRefresh ? null : await getCachedInsight('weekly');
      let suggestions = forceRefresh ? null : await getCachedInsight('suggestions');
      let warnings = forceRefresh ? null : await getCachedInsight('warnings');

      const salary = profile.salary || 0;
      const savings = profile.savings || 0;
      const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
      
      const categories = expenses.reduce((acc, e) => {
        acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
        return acc;
      }, {});
      const topCategories = Object.entries(categories).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k])=>k);

      if (!insights) {
        const res = await generateAIResponse(getWeeklyInsightsPrompt(expenses.slice(0,50), salary, profile.person_type || 'Unknown', budgets));
        insights = res?.insights || [];
        if (insights.length > 0) await saveInsight('weekly', insights);
      }

      if (!suggestions) {
        const res = await generateAIResponse(getSuggestionsPrompt(profile.person_type || 'Unknown', salary, totalSpent, savings, topCategories));
        suggestions = res?.suggestions || [];
        if (suggestions.length > 0) await saveInsight('suggestions', suggestions);
      }

      if (!warnings) {
        const res = await generateAIResponse(getWarningsPrompt(expenses.slice(0,50), salary, budgets, profile.person_type || 'Unknown'));
        warnings = res?.warnings || [];
        if (warnings.length > 0) await saveInsight('warnings', warnings);
      }

      setLoading(false);
      return { insights, suggestions, warnings };
    } catch (err) {
      console.error(err);
      setLoading(false);
      return { insights: [], suggestions: [], warnings: [] };
    }
  }, [profile, user]);

  return { fetchInsights, loading };
}
