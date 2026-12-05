# Tecnologia · ESO i Batxillerat · INS Montserrat Roig

Portal (index.html) amb els cursos. 2n BAT (Tecnologia i Enginyeria II, preparació PAU) a 2bat.html; 3r ESO a 3eso/.

Web estàtica en blanc, negre i grisos (HTML + CSS + JS, sense dependències de compilació) per a l'alumnat de 2n de Batxillerat de l'INS Montserrat Roig.

## Estructura

```
index.html              Portal general: ESO i Batxillerat
2bat.html               Portada de 2n BAT i llista de blocs
3eso/                   3r ESO: index.html, estructures, maquines, mecanismes (+ .js amb BLOC.eso = true)
pneumatica.html         Bloc: pneumàtica i oleohidràulica
termodinamica.html      Bloc: termodinàmica i màquines tèrmiques
cc.html                 Bloc: circuits de corrent continu
ca.html                 Bloc: circuits de corrent altern
pau.html                Com és la PAU i on trobar exàmens
simuladors.html         Índex de simuladors
simuladors/
  circuit-mixt.html     Simulador CC nivell PAU (esquema + 3D)
  kirchhoff.html        Simulador de Kirchhoff (esquema + 3D)
  crea-exercici-cc.html Crea el teu exercici de CC
  rlc.html              Simulador RLC sèrie i paral·lel (esquema + 3D)
  cilindre.html         Simulador de cilindres pneumàtics i oleohidràulics
  maquina-termica.html  Simulador de motors, frigorífics i bombes de calor
assets/
  estil.css             Estil comú (blau #215f89, mode fosc automàtic)
  cc.js                 Generador d'exercicis i test del bloc CC
  ca.js                 Generador d'exercicis i test del bloc CA
  bloc.js               Motor comú (generador, test, passos) dels blocs nous
  pneumatica.js         Dades del bloc de pneumàtica
  termodinamica.js      Dades del bloc de termodinàmica
```

Cada bloc segueix la mateixa estructura: 1) teoria, 2) fórmules amb unitats, 3) exemples resolts, 4) exercicis tipus PAU amb solució, 5) generador d'exercicis, 6) test tipus PAU, 7) simuladors.

## Publicar a GitHub Pages (compte: pcalvache-tecno)

Adreça final de la web: **https://pcalvache-tecno.github.io/**

1. Entra a GitHub amb el compte `pcalvache-tecno` i crea un repositori nou (botó **New**).
2. Nom del repositori, exactament: `pcalvache-tecno.github.io` · marca **Public** · **Create repository**.
3. Clica **uploading an existing file**, arrossega-hi tot el contingut d'aquesta carpeta descomprimida (fitxers i carpetes `assets` i `simuladors`, no la carpeta que els conté) i prem **Commit changes**.
4. Ves a **Settings → Pages** i comprova que *Source* és **Deploy from a branch**, branca `main`, carpeta `/ (root)`. Desa si cal.
5. En un o dos minuts la web és a https://pcalvache-tecno.github.io/

Per actualitzar-la, torna a pujar només els fitxers modificats (substitueixen els anteriors).

## Pla de treball

- [x] Corrent continu
- [x] Corrent altern (simulador RLC esquema + 3D)
- [ ] Màquines elèctriques de c.c.
- [x] Pneumàtica i oleohidràulica (simulador de cilindres esquema + 3D)
- [x] Termodinàmica i màquines tèrmiques (simulador esquema + 3D)
- [ ] Sistemes digitals i de control
- [ ] Estàtica · Cinemàtica i dinàmica de màquines · Materials i fabricació
- [ ] Exàmens de mostra amb estructura PAU (test + 3 problemes) i generador d'exàmens
- [ ] Versions en altres llengües (castellà, anglès, àrab, xinès...)

## Idiomes (previst)

El contingut original és en català. Per afegir llengües, cada traducció anirà en una carpeta pròpia (`es/`, `en/`, `ar/`, `zh/`) amb les mateixes pàgines, i un selector d'idioma a la capçalera. L'àrab necessita `dir="rtl"` a l'etiqueta `<html>`; les fórmules i els esquemes es mantenen iguals.

## Criteris

- Exercicis **tipus PAU** inventats per practicar; mai es presenten com a exàmens reals.
- Només fórmules i mètodes vistos a classe; decimals (no fraccions); paral·lel amb la forma 1/R.
- Resultats amb unitats i unes 4 xifres significatives, com demana la PAU.
- La vista 3D carrega three.js des de jsDelivr: cal connexió a internet.
