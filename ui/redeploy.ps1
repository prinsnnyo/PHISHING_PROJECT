# Remove .vercel folder and redeploy
Remove-Item -Recurse -Force .vercel -ErrorAction SilentlyContinue
Write-Host "✓ Cleared Vercel config" -ForegroundColor Green
Write-Host ""
Write-Host "Now deploying to Vercel..." -ForegroundColor Cyan
vercel --prod
