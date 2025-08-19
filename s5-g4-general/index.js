import axios from 'axios';

// Aşağıdaki Fonksiyonu değiştirmeyin

export async function ipAdresimiAl() {
  return await axios({
    method: 'get',
    url: 'https://apis.ergineer.com/ipadresim',
  }).then(function (response) {
    return response.data;
  });
}

/*

    ADIM 1: Aşağdıdaki getData() fonskiyonunda axios kullanarak, aşağıdaki URL'ye GET sorgusu atacağız:
  https://apis.ergineer.com/ipgeoapi/{ipAdresiniz}

  Fonksiyon gelen data'yı(obje) geri dönmeli
	
    NOT: ipAdresinizi ipAdresimiAl fonksiyonu ile alabilirsiniz.

  NOT2: gelen datayı browser'da network tab'ından inceleyin. 
  (network tab'ından inceleyemezseniz get isteklerinin URL'ini browser'dan açıp da kontrol edebilirsiniz. 😉)

  Bu data Adım 2'de oluşturacağınız component'de argüman olarak kullanılıyor, önden içindeki verilere(key-Value ikililerine) bakmanız iyi olur).
*/

export async function getData() {
  const ipAdresiniz = await ipAdresimiAl();
  const response = await axios.get(
    `https://apis.ergineer.com/ipgeoapi/${ipAdresiniz}`
  );
  return response.data;
}

/*
    ADIM 2: Aşağıdaki cardOlustur fonskiyonunu argüman olarak sadece 1 nesne alacak şekilde tanımlayın.

  Bu fonksiyonda DOM metotlarını ve özelliklerini kullanarak, aşağıdaki element'i oluşturup dönün.

  Not: Ülke Bayrağını bu linkten alabilirsiniz:
  'https://flaglog.com/codes/standardized-rectangle-120px/{ülkeKodu}.png';
	
    <div class="card">
    <img src={ülke bayrağı url} />
    <div class="card-info">
      <h3 class="ip">{ip adresi}</h3>
      <p class="ulke">{ülke bilgisi (ülke kodu)}</p>
      <p>Enlem: {enlem} Boylam: {boylam}</p>
      <p>Şehir: {şehir}</p>
      <p>Saat dilimi: {saat dilimi}</p>
      <p>Para birimi: {para birimi}</p>
      <p>ISP: {isp}</p>
    </div>
  </div>
*/
export function cardOlustur(item) {
  const div = document.createElement('div');
  div.className = 'card';

  const img = document.createElement('img');
  img.src = `https://flaglog.com/codes/standardized-rectangle-120px/${item.ülkeKodu}.png`;
  div.appendChild(img);

  const div2 = document.createElement('div');
  div2.className = 'card-info';
  div.appendChild(div2);

  const h3 = document.createElement('h3');
  h3.className = 'ip';
  h3.textContent = `${item.sorgu}`;
  div2.appendChild(h3);

  const pUlke = document.createElement('p');
  pUlke.className = 'ulke';
  pUlke.textContent = `${item.ülke} (${item.ülkeKodu})`;
  div2.appendChild(pUlke);

  const pEnlem = document.createElement('p');
  pEnlem.textContent = `Enlem: ${item.enlem} Boylam: ${item.boylam}`;
  div2.appendChild(pEnlem);

  const pSehir = document.createElement('p');
  pSehir.textContent = `Şehir: ${item.şehir}`;
  div2.appendChild(pSehir);

  const pSaat = document.createElement('p');
  pSaat.textContent = `Saat dilimi: ${item.saatdilimi}`;
  div2.appendChild(pSaat);

  const pPara = document.createElement('p');
  pPara.textContent = `Para birimi: ${item.parabirimi}`;
  div2.appendChild(pPara);

  const ispP = document.createElement('p');
  ispP.textContent = `ISP: ${item.isp}`;
  div2.appendChild(ispP);

  return div;
}
