# Prompt ChatGPT: Ilustrasi Cover PDF Semester 2

Generator slide (`npm run build:s2-pdfs`) memakai **ilustrasi SVG bawaan** di setiap cover.
Kalau ingin cover bergaya ilustrasi tangan yang lebih kaya, buat gambarnya di ChatGPT (image
generation) dengan prompt di bawah ini, lalu ganti otomatis lewat slot gambar.

## Cara pakai

1. Buka ChatGPT, tempel **Gaya Dasar** di bawah, lalu tambahkan satu prompt pertemuan.
2. Unduh hasilnya sebagai **PNG** (latar putih atau transparan, rasio sekitar **4:3**, minimal 1600 px lebar).
3. Simpan dengan nama persis `s2-01.png` … `s2-11.png` di folder **`assets/pdf-covers/`**.
4. Jalankan:

   ```bash
   npm run build:s2-pdfs
   ```

   Generator otomatis memakai `assets/pdf-covers/s2-XX.png` bila ada (kalau tidak ada, ilustrasi SVG tetap dipakai),
   lalu menulis ulang `downloads/Pertemuan X - S2 (PAV).pdf`, `assets/slides/s2-XX/slide-NN.webp`,
   `src/data/syllabus.json`, dan `assets/pdf-materi-embed.js`.
5. Cek hasil di `downloads/`, lalu commit.

> Tips: Latar putih polos lebih aman daripada transparan. Generator memotong area gambar
> ke kotak ilustrasi cover (sekitar 640 × 500 px) dengan `object-fit: contain`.

## Gaya Dasar (tempel di awal setiap prompt)

```text
Monochrome illustration printed in a single electric cobalt blue ink (#173BF0) on a pure white
(or transparent) background. Risograph print look: crisp hand-drawn ink line-art with uneven
line weight, flat cobalt fills, and coarse halftone dot shading in the shadows. Cute, expressive
object characters with big round cartoon eyes and tiny smiles (no human faces needed).
Playful editorial collage composition, generous white space around the objects, a few small
four-point sparkles. No other colors, no gradients, no photorealism, no text other than the
short labels requested, no logos, no watermark. Landscape 4:3.
```

## Prompt per pertemuan

### s2-01: Syuting di Area Sekolah (Pra-STS • Iklan Layanan Masyarakat)

```text
A smartphone mounted on a small tripod, with big expressive eyes on its screen, standing next
to a folding reflector character and a lapel microphone character. In the background, a simple
school corridor outline with windows. A tiny clapperboard character peeks from the corner.
Small label on the phone screen: "REC".
```

### s2-02: B-Roll & Kontinuitas (Pra-STS • Iklan Layanan Masyarakat)

```text
A cheerful clapperboard character holding a small film strip of five tiny frames (close-up eye,
hands, wide shot, over-the-shoulder, unique angle). Next to it, a microphone character wearing
headphones listening to a calm sound wave labeled "ROOM TONE". A polaroid photo character with
eyes shows a continuity snapshot.
```

### s2-03: Rough Cut & Ultra Key (Pra-STS • Iklan Layanan Masyarakat)

```text
A laptop character with big eyes showing a simple video editing timeline with stacked clip
bars. Beside it, a green-screen backdrop drawn in the same cobalt ink with a halftone
checkerboard, and a pair of scissors character cutting a film strip. A small folder character
labeled "RAW" sits in front.
```

### s2-04: Audio Mixing & Grafis CTA (Pra-STS • Iklan Layanan Masyarakat)

```text
A mixing fader console character with expressive eyes, three sliders at different heights,
next to a speaker character emitting sound waves. A megaphone character shouts a short slogan
banner with three blank lines (no readable text). A small level meter bar peaks just below the
top mark.
```

### s2-05: Color Grading & Master Export (Pra-STS • Iklan Layanan Masyarakat)

```text
A color wheel character with big eyes and a tiny smile, three small grading wheels around it,
next to a monitor character showing a waveform scope. A film reel character rolls out of an
export box labeled "MP4". Halftone shading on the wheels.
```

### s2-06: Pra-Produksi Short Movie, Struktur 3 Babak (Pra-SAS • Short Movie 3 Menit)

```text
A script page character with eyes, showing a simple rising-and-falling story curve with a dot
at the peak, next to a floor plan sheet character with two circles labeled "A" and "B", a
dashed line between them, and three tiny camera icons on one side. A pencil character leans on
the script. Small label on the script: "NASKAH".
```

### s2-07: Shooting Hari 1, Master Shot & Eyeline (Pra-SAS • Short Movie 3 Menit)

```text
Two framed TV-screen characters side by side: one shows two simple person silhouettes facing
each other (master shot), the other shows an over-the-shoulder view. A camera character with
expressive eyes looks at them through its lens. A small clapperboard labeled "TAKE 1" sits
below.
```

### s2-08: Shooting Hari 2, Insert Shot & Wild Foley (Pra-SAS • Short Movie 3 Menit)

```text
A camera viewfinder character showing an extreme close-up of an eye, surrounded by small
insert-shot props with faces: a wall clock, a sneaker, a door handle, and a book. A boom
microphone character records the sneaker's footstep, with a tiny sound wave labeled
"FOLEY".
```

### s2-09: Lab Film 1, Sync Audio & J-Cut / L-Cut (Pra-SAS • Short Movie 3 Menit)

```text
A video timeline panel character with three tracks (V1, A1, A2) where a vertical marker line
aligns two clap spikes. A clapperboard character claps happily above it. The clip edges form
the letters "J" and "L" shapes subtly. A pair of scissors character trims the end of a clip.
```

### s2-10: Sound Design Film Pendek (Pra-SAS • Short Movie 3 Menit)

```text
A pair of over-ear headphones character with expressive eyes wrapped around a five-layer
audio track panel (dialog, foley, room, ambience, score bars). Musical note characters float
around. A small quiet moment is shown as an empty gap in the score track with a tiny "shh"
cloud.
```

### s2-11: Proyek SAS, Film Look & Rolling Credits (Pra-SAS • Short Movie 3 Menit)

```text
A vintage film camera character with two reels and big eyes, projecting light onto a small
screen showing rolling end credits (simple text lines, the top line "THE END"). Beside it, a
round vectorscope dial character with a diagonal skin-tone line. Popcorn bucket character
cheering in the corner.
```
