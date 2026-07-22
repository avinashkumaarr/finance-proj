import { useEffect } from 'react';
import { Platform, PermissionsAndroid } from 'react-native';
import SmsListener from 'react-native-android-sms-listener';
import { parseTransactionSMS } from '../utils/smsParser';
import { supabase } from '../utils/supabase';
import { useAuth } from '../components/AuthContext';

export function useSMSListener() {
  const { user } = useAuth();

  useEffect(() => {
    if (Platform.OS !== 'android' || !user) return;

    let subscription: any = null;

    const requestPermissionsAndListen = async () => {
      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.READ_SMS,
          PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
        ]);

        if (
          granted['android.permission.READ_SMS'] === PermissionsAndroid.RESULTS.GRANTED &&
          granted['android.permission.RECEIVE_SMS'] === PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log('SMS Permissions Granted! Listening for incoming transactions...');
          
          subscription = SmsListener.addListener(async (message: any) => {
            const parsed = parseTransactionSMS(message.body);
            
            if (parsed.isValid && user?.id !== 'demo-user') {
              console.log('Valid transaction found via SMS:', parsed);
              
              // Automatically insert into Supabase
              try {
                const { error } = await supabase.from('expenses').insert([{
                  user_id: user.id,
                  amount: parsed.amount,
                  category: parsed.category,
                  purpose: `Auto: ${parsed.merchant}`,
                  date: parsed.timestamp,
                }]);
                
                if (error) console.error('Error inserting SMS transaction:', error);
                else console.log('Successfully recorded SMS expense!');
              } catch (err) {
                console.error('Offline SMS capture error:', err);
              }
            } else if (parsed.isValid && user?.id === 'demo-user') {
              console.log('Demo mode intercepted SMS transaction:', parsed);
            }
          });
        }
      } catch (err) {
        console.warn('SMS Permission request failed:', err);
      }
    };

    requestPermissionsAndListen();

    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, [user]);
}
