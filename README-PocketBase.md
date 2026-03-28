# PocketBase Entegrasyonu Kılavuzu

## Genel Bakış

Bu proje artık hem Google Sheets hem de PocketBase ile çalışabilir. PocketBase, Google Sheets'e göre daha hızlı, güvenli ve özellikli bir alternatif sunar.

## PocketBase Avantajları

1. **Hız**: Google Apps Script'e göre çok daha hızlı yanıt süreleri
2. **Güvenlik**: Built-in authentication ve authorization
3. **Real-time**: Anlık veri güncellemeleri ve bildirimler
4. **Dosya Yönetimi**: Google Drive yerine yerel dosya sistemi
5. **Kurulum Kolaylığı**: Tek binary dosya ile çalışır
6. **Açık Kaynak**: Tamamen ücretsiz ve açık kaynaklı

## Kurulum

### 1. PocketBase İndirme

```bash
# Proje kök dizininde pocketbase klasörü oluşturun
mkdir pocketbase
cd pocketbase

# PocketBase'i indirin (Windows için)
# https://pocketbase.io/docs/ adresinden uygun sürümü indirin
```

### 2. PocketBase Başlatma

```bash
# Windows
cd pocketbase
pocketbase.exe serve

# Linux/Mac
cd pocketbase
./pocketbase serve
```

Varsayılan olarak `http://127.0.0.1:8090` adresinde çalışacaktır.

### 3. Admin Hesabı Oluşturma

1. Tarayıcıda `http://127.0.0.1:8090/_/` adresini açın
2. Admin hesabı oluşturun

### 4. Koleksiyonları Oluşturma

PocketBase admin panelinde aşağıdaki koleksiyonları oluşturun:

#### users Koleksiyonu
- name: text (required)
- email: email (required, unique)
- ekipKodu: text (required)
- role: select (options: admin, user)
- pin: text (required, hidden)

#### Diğer Koleksiyonlar
- reports (Sorunlar)
- damage_reports (Hasar Tespitleri)
- inventory_logs (Envanter Kayıtları)
- job_completions (İş Tamamlamalar)
- vehicle_logs (Araç Kayıtları)
- modem_setups (Modem Kurulumlar)
- port_changes (Port Değişimleri)
- improvement_reports (İyileştirme Bildirimleri)
- kablo_material_reports (KABLO MALZEME)
- announcements (Duyurular)

## Kullanım

### 1. Veritabanı Seçimi

Uygulamada Google Sheets ve PocketBase arasında geçiş yapabilirsiniz:

1. Admin paneline giriş yapın
2. "Ayarlar" sekmesine gidin
3. "Veritabanı Ayarları" bölümünden PocketBase'i seçin
4. PocketBase URL'sini girin (varsayılan: http://127.0.0.1:8090)

### 2. PIN ile Authentication

PocketBase için özel bir authentication endpoint'i oluşturulmuştur:

```javascript
// hooks/auth-with-pin.js dosyasını pocketbase/hooks/ klasörüne ekleyin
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

## Veri Geçişi

### Google Sheets'ten PocketBase'e Geçiş

1. Google Sheets'ten verileri CSV olarak dışa aktarın
2. PocketBase admin panelinden "Import" özelliğini kullanın
3. Veya aşağıdaki migration script'ini kullanın:

```javascript
// migration.js
const fs = require('fs');
const PocketBase = require('pocketbase/cjs');

const pb = new PocketBase('http://127.0.0.1:8090');

async function migrateData() {
  // Admin olarak giriş yapın
  await pb.admins.signInWithPassword('admin@example.com', 'password');
  
  // CSV dosyalarını oku ve PocketBase'e aktar
  const csvData = fs.readFileSync('data.csv', 'utf8');
  // ... migration logic
}

migrateData().catch(console.error);
```

## Performans Karşılaştırması

| Özellik | Google Sheets | PocketBase |
|---------|---------------|------------|
| Yanıt Süresi | 2-5 saniye | 50-200 ms |
| Concurrent Kullanıcı | Sınırlı | Yüksek |
| Real-time Updates | Hayır | Evet |
| Dosya Yönetimi | Google Drive | Yerel |
| Authentication | Yok | Built-in |
| Kurulum | Apps Script gerekir | Tek binary |

## Sorun Giderme

### PocketBase Başlamıyor
- Port 8090'un kullanımda olup olmadığını kontrol edin
- Firewall ayarlarını kontrol edin

### Bağlantı Hatası
- PocketBase sunucusunun çalıştığından emin olun
- URL'nin doğru olduğundan emin olun (http://127.0.0.1:8090)

### Authentication Hatası
- Kullanıcı koleksiyonunun doğru oluşturulduğundan emin olun
- PIN alanının eklendiğinden emin olun

## Geliştirme

### Local Development

```bash
# PocketBase'i başlatın
cd pocketbase
./pocketbase.exe serve

# React uygulamasını başlatın
npm run dev
```

### Production Deployment

PocketBase'i production'da çalıştırmak için:

1. Reverse proxy (nginx, apache) yapılandırın
2. SSL sertifikası ekleyin
3. Backup stratejisi oluşturun

## Destek

Sorularınız için:
- PocketBase dokümantasyonu: https://pocketbase.io/docs/
- GitHub issues: https://github.com/pocketbase/pocketbase/issues