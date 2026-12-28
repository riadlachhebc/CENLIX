# Creates (or updates) the Windows scheduled task that posts one CENLIX Short a day.
# Run again after changing post_time in config.json. Remove with:
#   Unregister-ScheduledTask -TaskName "CENLIX daily Short" -Confirm:$false
$ErrorActionPreference = "Stop"
$root   = Split-Path -Parent $MyInvocation.MyCommand.Path
$python = Join-Path $root ".venv\Scripts\pythonw.exe"      # pythonw: no console window pops up
$script = Join-Path $root "shorts.py"
$config = Get-Content (Join-Path $root "config.json") -Raw | ConvertFrom-Json
$time   = [datetime]::ParseExact($config.post_time, "HH:mm", $null)

if (-not (Test-Path $python)) { throw "Python environment missing: $python" }

$action   = New-ScheduledTaskAction -Execute $python -Argument "`"$script`" daily" -WorkingDirectory $root
$trigger  = New-ScheduledTaskTrigger -Daily -At $time
$settings = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -WakeToRun `
    -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -ExecutionTimeLimit (New-TimeSpan -Hours 2) `
    -MultipleInstances IgnoreNew `
    -RestartCount 2 -RestartInterval (New-TimeSpan -Minutes 30)
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited

Register-ScheduledTask -TaskName "CENLIX daily Short" -Action $action -Trigger $trigger -Settings $settings `
    -Principal $principal -Description "Renders and uploads the next approved CENLIX YouTube Short ($root)" -Force | Out-Null

$task = Get-ScheduledTask -TaskName "CENLIX daily Short"
"Scheduled: every day at $($config.post_time) (this PC's time). Next run: $((Get-ScheduledTaskInfo -TaskName 'CENLIX daily Short').NextRunTime)"
