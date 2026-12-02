// Koppeling met Supabase (hetzelfde project als de AI-initiatievenbank).
// De "anon public" sleutel is bedoeld om in een website te staan; de beveiliging zit in de opslagregel (woning.sql).
window.WONING_CONFIG = {
  supabaseUrl: 'https://vuxjuudfdkekktxoqhgo.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1eGp1dWRmZGtla2t0eG9xaGdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIxMjYzNDYsImV4cCI6MjEwNzcwMjM0Nn0.FkKRPI2Jy91FsBXFAzftrfasMK_UPt12cxsiQgl6S2Y',
  // De toegangsgebruiker uit Authentication > Users; het wachtwoord daarvan is de sleutel die je deelt
  toegang: 'toegang@woning-3d.nl',
  // Opslagbak en bestandsnamen van de modellen in Supabase Storage (direct in de bak, zonder map)
  bak: 'woning',
  bestand: 'begane-grond-3d.html',
  bestandBoven: 'bovenverdieping-3d.html',
};
