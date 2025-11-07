module.exports = {
  apps: [
    {
      name: 'ucell-report-api',
      script: 'src/server.js',
      cwd: '/opt/ucell-task/backend',
      instances: 1,
      autorestart: true,
      watch: false,
      env: {
        NODE_ENV: 'production',
        PORT: 4000,
        DB_HOST: 'localhost',
        DB_PORT: 5432,
        DB_NAME: 'ucell_task',
        DB_USER: 'postgres',
        DB_PASS: 'wsx'
      }
    }
  ]
};