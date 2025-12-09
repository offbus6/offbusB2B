module.exports = {
  apps: [
    {
      name: "offbus-backend",
      script: "dist-server/index.js",
      instances: 1,
      exec_mode: "fork",
      watch: false,
      env: {
        NODE_ENV: "production",
        PORT: 8000,
        DATABASE_URL:
          "postgresql://neondb_owner:npg_YwPaSJh28BXt@ep-jolly-bread-afxqzt8c.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require",
        PGDATABASE: "neondb",
        PGHOST: "ep-jolly-bread-afxqzt8c.c-2.us-west-2.aws.neon.tech",
        PGPORT: "5432",
        PGUSER: "neondb_owner",
        PGPASSWORD: "npg_YwPaSJh28BXt",
        REPLIT_DOMAINS: "offbus.co.in,offbus.replit.app",
        PORT: "8000",
        SESSION_SECRET:
          "rSffeo/mvlWCbkMtV+kVn8kon1Uzr1B+WwRMxFAJTlQeekcvk5yqLdYiZEpf9kY52TJTddfw9ZxwkDJQr4342g==",
        FRONTEND_URL: "http://offbus.co.in",
        WHATSAPP_API_URL: "http://bhashsms.com/api/sendmsg.php",
        WHATSAPP_UTIL_API_URL: "http://bhashsms.com/api/sendmsgutil.php"
      }
    }
  ]
};
