# Pornire pe Linux

Din folderul proiectului:

```bash
bash linux/install.sh      # o singură dată
bash linux/start.sh        # pornește site-ul la http://localhost:3100
```

| Script | Ce face |
|---|---|
| `install.sh` | Verifică Node.js, creează `.env.local`, instalează pachetele, construiește site-ul și rulează testele |
| `start.sh` | Pornește site-ul; îl reconstruiește doar după modificări. `start.sh rebuild` forțează reconstruirea |
| `start-dev.sh` | Mod de editare: modificările apar imediat în browser |

Oprire: `Ctrl+C` în terminal. Este nevoie de Node.js 24 sau mai nou; dacă lipsește, scripturile arată cum se instalează.

Pornire fără deschiderea browserului: `NO_BROWSER=1 bash linux/start.sh`.
