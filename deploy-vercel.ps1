$ErrorActionPreference = 'Stop'

Write-Host 'Building the production site...'
npm.cmd run build
if ($LASTEXITCODE -ne 0) {
  throw "Production build failed with exit code $LASTEXITCODE."
}

Write-Host 'Deploying to Vercel production...'
vercel.cmd deploy --prod
if ($LASTEXITCODE -ne 0) {
  throw "Vercel deployment failed with exit code $LASTEXITCODE. Run 'vercel login' and try again."
}
