# PocketBase Kurulum ve Yapılandırma

## 1. PocketBase İndirme ve Kurulum

1. PocketBase'i [resmi siteden](https://pocketbase.io/docs/) indirin
2. Proje kök dizininde `pocketbase` klasörü oluşturun
3. İndirilen zip dosyasını bu klasöre çıkarın

## 2. PocketBase Başlatma

```bash
# Windows
cd pocketbase
pocketbase.exe serve

# Linux/Mac
cd pocketbase
./pocketbase serve
```

Varsayılan olarak PocketBase `http://127.0.0.1:8090` adresinde çalışacaktır.

## 3. Admin Hesabı Oluşturma

1. Tarayıcıda `http://127.0.0.1:8090/_/` adresini açın
2. Admin hesabı oluşturun

## 4. Koleksiyonları Oluşturma

Aşağıdaki koleksiyonları PocketBase admin panelinde oluşturun:

### users Koleksiyonu
- name: text (required)
- email: email (required, unique)
- ekipKodu: text (required)
- role: select (options: admin, user)
- pin: text (required, hidden)

### reports Koleksiyonu (Sorunlar)
- ekipKodu: text (required)
- hizmetNo: text
- saha: text
- kutu: text
- sorunTipi: text
- aciklama: text
- konum: json (lat, lng)
- foto: file (optional)
- timestamp: datetime (default: now)

### damage_reports Koleksiyonu (Hasar Tespitleri)
- ekipKodu: text (required)
- projeId: text
- hasarYapanAdSoyad: text
- tcKimlik: text
- vergiNo: text
- telNo: text
- hasarYapanAdres: text
- hasarTarihi: date
- hasarSaati: time
- hasarYeri: text
- hasarOlusSekli: text
- tesisCinsiMiktari: text
- etkilenenAboneSayisi: number
- duzenleyenPersonel: text
- duzenleyenUnvan: text
- tanikBilgileri: text
- guvenlikGorevlisi: text
- ihbarEden: text
- kullanilanMalzemeler: text
- konum: json (lat, lng)
- foto: file (optional)
- timestamp: datetime (default: now)

### inventory_logs Koleksiyonu (Envanter Kayıtları)
- ekipKodu: text (required)
- actionType: text (required)
- serialNumber: text
- hizmetNo: text
- deviceType: text
- timestamp: datetime (default: now)

### job_completions Koleksiyonu (İş Tamamlamalar)
- ekipKodu: text (required)
- hizmetNo: text
- isTipi: text
- isAdedi: number
- timestamp: datetime (default: now)

### vehicle_logs Koleksiyonu (Araç Kayıtları)
- ekipKodu: text (required)
- plaka: text
- kilometre: number
- timestamp: datetime (default: now)

### modem_setups Koleksiyonu (Modem Kurulumlar)
- ekipKodu: text (required)
- hizmetNo: text
- modemTipi: text
- aciklama: text
- timestamp: datetime (default: now)

### port_changes Koleksiyonu (Port Değişimleri)
- ekipKodu: text (required)
- hizmetNo: text
- yeniPort: text
- yeniDevre: text
- aciklama: text
- timestamp: datetime (default: now)

### improvement_reports Koleksiyonu (İyileştirme Bildirimleri)
- ekipKodu: text (required)
- yerlesimAdi: text
- bakimTarihi: date
- kabloDurumu: text
- menholDurumu: text
- direkDurumu: text
- direkDonanimDurumu: text
- kutuKabinDurumu: text
- takdirPuani: number
- konum: json (lat, lng)
- foto: file (optional)
- timestamp: datetime (default: now)

### kablo_material_reports Koleksiyonu (KABLO MALZEME)
- ekipKodu: text (required)
- actionType: text (required)
- items: json (array of {material, quantity})
- timestamp: datetime (default: now)

### announcements Koleksiyonu (Duyurular)
- sender: text (required)
- targetTeam: text
- title: text (required)
- message: text (required)
- timestamp: datetime (default: now)

## 5. API Anahtarları ve İzinler

1. Admin panelinde "Settings" > "API" bölümüne gidin
2. Public API access'i etkinleştirin
3. Gerekli koleksiyonlar için CRUD izinlerini ayarlayın:
   - users: Sadece admin için tam erişim
   - announcements: Herkes okuyabilir, sadece admin yazabilir
   - Diğer koleksiyonlar: Authenticated kullanıcılar yazabilir, herkes okuyabilir

## 6. Custom Endpoint Oluşturma (PIN ile Login)

PocketBase hooks klasöründe `auth-with-pin.js` dosyası oluşturun:

```javascript
// hooks/auth-with-pin.js
routerAdd('POST', '/api/collections/users/auth-with-pin', (c) => {
    const data = $apis.requestInfo(c).data
    
    // Find user by PIN
    const user = $app.dao().findFirstRecordByData(
        'users', 
        'pin', 
        data.pin
    )
    
    if (!user) {
        throw new BadRequestError('Invalid PIN')
    }
    
    // Check role if specified
    if (data.isAdmin && user.get('role') !== 'admin') {
        throw new ForbiddenError('Admin access required')
    }
    
    // Generate token
    const token = $tokens.recordAuthToken($app.dao(), user)
    
    return {
        record: $app.dao().recordToJSON(user),
        token: token
    }
})
```

## 7. Frontend Entegrasyonu

Frontend kodunda PocketBase URL'sini güncelleyin:

```javascript
// hooks/useAppState.ts
const defaultState: AppState = {
  // ... other fields
  pocketBaseUrl: 'http://127.0.0.1:8090'
};
```

## 8. Veri Geçişi

Mevcut Google Sheets verilerini PocketBase'e geçirmek için:

1. Google Sheets'ten verileri CSV olarak dışa aktarın
2. PocketBase admin panelinden "Import" özelliğini kullanın
3. Veya özel bir migration script'i yazın