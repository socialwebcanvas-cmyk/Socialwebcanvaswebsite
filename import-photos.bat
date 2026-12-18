@echo off
setlocal enabledelayedexpansion
set "PROJ=%~dp0public\projects"
set "SRC=%USERPROFILE%\Downloads"

echo Importing demo photos from your Downloads folders...
echo.

rem folder-in-Downloads  category-in-project
call :copycat restorant restaurant
call :copycat restaurant restaurant
call :copycat jewellery jewellery
call :copycat jewelery jewellery
call :copycat estate estate
call :copycat real-estate estate
call :copycat burger burger
call :copycat gym gym
call :copycat rooms rooms
call :copycat hotel rooms
call :copycat fashion fashion
call :copycat grocery grocery
call :copycat salon salon
call :copycat professional professional
call :copycat portfolio portfolio
call :copycat custom custom

echo.
echo Done. Photos are in public\projects
pause
exit /b

:copycat
if not exist "%SRC%\%1\*.jpg" exit /b
set /a i=2
for %%F in ("%SRC%\%1\*.jpg") do (
  if !i! LEQ 4 (
    copy /y "%%F" "%PROJ%\%2-!i!.jpg" >nul
    echo   %1  -^>  %2-!i!.jpg
    set /a i+=1
  )
)
exit /b
