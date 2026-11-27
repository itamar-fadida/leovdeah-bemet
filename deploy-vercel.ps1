$ErrorActionPreference = 'Stop'

Write-Host 'Building the production site...'
npm.cmd run build

Write-Host 'Deploying to Vercel production...'
vercel.cmd deploy --prod
