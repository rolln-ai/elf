#!/usr/bin/env python3
"""Fetch the staff, board, and honoree portraits and the cookbook cover shown on serviciosdelaraza.org.
Plain GETs of image files only, one at a time with a pause. Writes to docs/photo-pool/portraits/ (gitignored)."""
import time, urllib.request, pathlib
U = 'https://serviciosdelaraza.org/wp-content/uploads/'
FILES = {
  'staff-rudy-gonzales': '2021/06/681A0102-2-e1702500756382-1024x717.jpg',
  'staff-ana-vizoso': '2021/06/681A0072-e1702497031936-1024x692.jpg',
  'staff-josef-lopez': '2023/07/Josef-1024x859.jpg',
  'staff-james-gillespie': '2021/09/681A9950-e1703004741754-1024x672.jpg',
  'staff-marshall-ward': '2025/10/Marshall-Ward-e1760544646726-871x1024.jpg',
  'staff-veronica-saldana': '2023/11/Veronica-1024x858.jpg',
  'staff-flave-graciano': '2026/09/Flaviano-Graciano-1024x819.jpg',
  'staff-velia-rincon': '2023/11/681A0130-2-e1702506263317-1024x685.jpg',
  'staff-tracy-thornton': '2021/06/681A0134-e1702497684807-1024x725.jpg',
  'staff-ashlie-mason': '2021/06/681A9716-2-1-e1701983168268-1024x709.jpg',
  'role-bh-codirector-1': '2021/06/681A0120-e1702498046461-1024x701.jpg',
  'role-bh-codirector-2': '2021/06/681A0092-3-e1704992581179-1024x722.jpg',
  'role-help-director': '2021/06/681A0108-2-e1702499558958-1024x670.jpg',
  'role-star-director': '2023/02/681A5986-e1717101745964-1024x676.jpg',
  'role-workforce-director': '2021/06/681A0062-e1702498515115-1024x688.jpg',
  'role-reentry-director': '2021/06/Valentino-Alvarado-1024x768.jpg',
  'role-essentials-director': '2021/06/681A9781-2-e1701293415129-1024x727.jpg',
  'role-lagente-director': '2021/06/681A7447-e1719431546271-1024x717.jpg',
  'board-luis-torres': '2025/08/Screenshot-2025-08-20-at-11.09.45-AM.jpg',
  'board-richard-sans-soucy': '2026/10/RichardKSansSoucy.jpg',
  'board-jorge-pesqueira': '2026/10/Jorge.jpg',
  'award-ken-salazar': '2025/05/HS_Ken-Salazar.jpg',
  'award-james-coleman': '2025/05/HS_James-Coleman-1.jpg',
  'award-stan-hilkey': '2025/05/HS_Stan-Hilkey-1.png',
  'award-carlotte-espinoza': '2025/05/HS_Carlota-EspinoZa.jpg',
  'award-rd-sewald': '2025/05/HS_RD-Sewald.jpg',
  'award-antonio-esquibel': '2025/05/Antonio-Esquibel.png',
  'cookbook-cover': '2025/09/Front-Cover.jpg',
}
out = pathlib.Path('docs/photo-pool/portraits')
for name, path in FILES.items():
    ext = path.rsplit('.', 1)[1]
    dest = out / f'{name}.{ext}'
    if dest.exists(): continue
    req = urllib.request.Request(U + path, headers={'User-Agent': 'Mozilla/5.0 (elf-day rebuild; one request at a time)'})
    with urllib.request.urlopen(req, timeout=30) as r:
        if r.status != 200: raise SystemExit(f'{r.status} {path}')
        dest.write_bytes(r.read())
    print('ok', dest.name)
    time.sleep(0.8)
