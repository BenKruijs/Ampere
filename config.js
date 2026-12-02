// Koppeling met Supabase (hetzelfde project als de AI-initiatievenbank).
// De "anon public" sleutel is bedoeld om in een website te staan; de beveiliging zit in de opslagregel (woning.sql).
window.WONING_CONFIG = {
  supabaseUrl: 'https://vuxjuudfdkekktxoqhgo.supabase.co',
  supabaseAnonKey: 'eyJhbGci••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••',
  // De toegangsgebruiker uit Authentication > Users; het wachtwoord daarvan is de sleutel die je deelt
  toegang: 'toegang@woning-3d.nl',
  // Opslagbak en bestandsnamen van de modellen in Supabase Storage (direct in de bak, zonder map)
  bak: 'woning',
  bestand: 'begane-grond-3d.html',
  bestandBoven: 'bovenverdieping-3d.html',
};
