import urllib.request
import os
import ssl

os.makedirs('img/logos', exist_ok=True)

urls = {
    'udelar.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Logo_de_la_Universidad_de_la_Rep%C3%BAblica_%28Uruguay%29.svg/512px-Logo_de_la_Universidad_de_la_Rep%C3%BAblica_%28Uruguay%29.svg.png',
    'utec.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Logo_UTEC_Uruguay.png/512px-Logo_UTEC_Uruguay.png',
    'ort.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Logo_Universidad_ORT_Uruguay.svg/512px-Logo_Universidad_ORT_Uruguay.svg.png',
    'utu.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_de_la_UTU.png/512px-Logo_de_la_UTU.png',
    'ucu.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Logo_Universidad_Cat%C3%B3lica_del_Uruguay.svg/512px-Logo_Universidad_Cat%C3%B3lica_del_Uruguay.svg.png',
    'um.png': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Logo_de_la_Universidad_de_Montevideo.svg/512px-Logo_de_la_Universidad_de_Montevideo.svg.png',
    'anep.png': 'https://www.anep.edu.uy/sites/default/files/images/logo_cfe_rgb.png',
    'claeh.png': 'https://universidad.claeh.edu.uy/wp-content/uploads/2020/05/logo-claeh-universidad-footer.png'
}

req_headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
}

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

for filename, url in urls.items():
    try:
        filepath = os.path.join('img/logos', filename)
        req = urllib.request.Request(url, headers=req_headers)
        with urllib.request.urlopen(req, context=ctx) as response, open(filepath, 'wb') as out_file:
            data = response.read()
            out_file.write(data)
        print(f"Downloaded {filename}")
    except Exception as e:
        print(f"Error downloading {filename}: {e}")
