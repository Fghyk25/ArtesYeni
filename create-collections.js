/**
 * PocketBase Koleksiyon Oluşturma Script'i
 * 
 * Kullanım:
 * 1. PocketBase'i başlatın: pocketbase serve
 * 2. Bu script'i çalıştırın: node create-collections.js
 * 
 * Not: Script çalıştırmadan önce PocketBase admin hesabı oluşturun
 * ve admin email/password bilgilerini aşağıda güncelleyin.
 */

const PocketBase = require('pocketbase/cjs');

// PocketBase admin bilgilerinizi buraya girin
const PB_ADMIN_EMAIL = 'admin@example.com';
const PB_ADMIN_PASSWORD = 'password123';
const PB_URL = 'http://127.0.0.1:8090';

async function createCollections() {
  const pb = new PocketBase(PB_URL);

  try {
    // Admin olarak giriş yap
    console.log('PocketBase admin olarak giriş yapılıyor...');
    await pb.admins.signInWithPassword(PB_ADMIN_EMAIL, PB_ADMIN_PASSWORD);
    console.log('✅ Giriş başarılı');

    // Koleksiyonları oluştur
    const collections = [
      // Users koleksiyonu
      {
        name: 'users',
        type: 'auth',
        schema: [
          {
            name: 'name',
            type: 'text',
            required: true,
            options: {
              min: 3,
              max: 100
            }
          },
          {
            name: 'email',
            type: 'email',
            required: true,
            options: {
              onlyUnique: true
            }
          },
          {
            name: 'ekipKodu',
            type: 'text',
            required: true,
            options: {
              min: 3,
              max: 20
            }
          },
          {
            name: 'role',
            type: 'select',
            required: true,
            options: {
              values: ['admin', 'user']
            }
          },
          {
            name: 'pin',
            type: 'text',
            required: true,
            options: {
              min: 3,
              max: 10,
              hidden: true
            }
          }
        ]
      },

      // Reports (Sorunlar) koleksiyonu
      {
        name: 'reports',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'hizmetNo',
            type: 'text',
            required: false
          },
          {
            name: 'saha',
            type: 'text',
            required: false
          },
          {
            name: 'kutu',
            type: 'text',
            required: false
          },
          {
            name: 'sorunTipi',
            type: 'text',
            required: false
          },
          {
            name: 'aciklama',
            type: 'text',
            required: false
          },
          {
            name: 'konum',
            type: 'json',
            required: false
          },
          {
            name: 'foto',
            type: 'file',
            required: false,
            options: {
              maxSelect: 1,
              maxSize: 5242880 // 5MB
            }
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Damage Reports (Hasar Tespitleri) koleksiyonu
      {
        name: 'damage_reports',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'projeId',
            type: 'text',
            required: false
          },
          {
            name: 'hasarYapanAdSoyad',
            type: 'text',
            required: false
          },
          {
            name: 'tcKimlik',
            type: 'text',
            required: false
          },
          {
            name: 'vergiNo',
            type: 'text',
            required: false
          },
          {
            name: 'telNo',
            type: 'text',
            required: false
          },
          {
            name: 'cepTel',
            type: 'text',
            required: false
          },
          {
            name: 'hasarYapanAdres',
            type: 'text',
            required: false
          },
          {
            name: 'hasarTarihi',
            type: 'date',
            required: false
          },
          {
            name: 'hasarSaati',
            type: 'text',
            required: false
          },
          {
            name: 'hasarYeri',
            type: 'text',
            required: false
          },
          {
            name: 'hasarOlusSekli',
            type: 'text',
            required: false
          },
          {
            name: 'tesisCinsiMiktari',
            type: 'text',
            required: false
          },
          {
            name: 'etkilenenAboneSayisi',
            type: 'text',
            required: false
          },
          {
            name: 'duzenleyenPersonel',
            type: 'text',
            required: false
          },
          {
            name: 'duzenleyenUnvan',
            type: 'text',
            required: false
          },
          {
            name: 'tanikBilgileri',
            type: 'text',
            required: false
          },
          {
            name: 'guvenlikGorevlisi',
            type: 'text',
            required: false
          },
          {
            name: 'ihbarEden',
            type: 'text',
            required: false
          },
          {
            name: 'kullanilanMalzemeler',
            type: 'text',
            required: false
          },
          {
            name: 'konum',
            type: 'json',
            required: false
          },
          {
            name: 'foto',
            type: 'file',
            required: false,
            options: {
              maxSelect: 1,
              maxSize: 5242880 // 5MB
            }
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Inventory Logs (Envanter Kayıtları) koleksiyonu
      {
        name: 'inventory_logs',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'actionType',
            type: 'select',
            required: true,
            options: {
              values: ['receive', 'install', 'return']
            }
          },
          {
            name: 'serialNumber',
            type: 'text',
            required: false
          },
          {
            name: 'hizmetNo',
            type: 'text',
            required: false
          },
          {
            name: 'deviceType',
            type: 'text',
            required: false
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Job Completions (İş Tamamlamalar) koleksiyonu
      {
        name: 'job_completions',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'hizmetNo',
            type: 'text',
            required: false
          },
          {
            name: 'isTipi',
            type: 'select',
            required: false,
            options: {
              values: ['ARIZA', 'TESİS']
            }
          },
          {
            name: 'isAdedi',
            type: 'number',
            required: false
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Vehicle Logs (Araç Kayıtları) koleksiyonu
      {
        name: 'vehicle_logs',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'plaka',
            type: 'text',
            required: false
          },
          {
            name: 'kilometre',
            type: 'number',
            required: false
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Modem Setups (Modem Kurulumlar) koleksiyonu
      {
        name: 'modem_setups',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'hizmetNo',
            type: 'text',
            required: false
          },
          {
            name: 'modemTipi',
            type: 'text',
            required: false
          },
          {
            name: 'aciklama',
            type: 'text',
            required: false
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Port Changes (Port Değişimleri) koleksiyonu
      {
        name: 'port_changes',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'hizmetNo',
            type: 'text',
            required: false
          },
          {
            name: 'yeniPort',
            type: 'text',
            required: false
          },
          {
            name: 'yeniDevre',
            type: 'text',
            required: false
          },
          {
            name: 'aciklama',
            type: 'text',
            required: false
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Improvement Reports (İyileştirme Bildirimleri) koleksiyonu
      {
        name: 'improvement_reports',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'yerlesimAdi',
            type: 'text',
            required: false
          },
          {
            name: 'bakimTarihi',
            type: 'date',
            required: false
          },
          {
            name: 'kabloDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'menholDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'direkDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'direkDonanimDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'kutuKabinDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'takdirPuani',
            type: 'number',
            required: false
          },
          {
            name: 'konum',
            type: 'json',
            required: false
          },
          {
            name: 'foto',
            type: 'file',
            required: false,
            options: {
              maxSelect: 1,
              maxSize: 5242880 // 5MB
            }
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Improvement Productions (İyileştirme İmalatları) koleksiyonu
      {
        name: 'improvement_productions',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'yerlesimAdi',
            type: 'text',
            required: false
          },
          {
            name: 'bakimTarihi',
            type: 'date',
            required: false
          },
          {
            name: 'kabloDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'menholDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'direkDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'direkDonanimDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'kutuKabinDurumu',
            type: 'text',
            required: false
          },
          {
            name: 'takdirPuani',
            type: 'number',
            required: false
          },
          {
            name: 'konum',
            type: 'json',
            required: false
          },
          {
            name: 'foto',
            type: 'file',
            required: false,
            options: {
              maxSelect: 1,
              maxSize: 5242880 // 5MB
            }
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Kablo Material Reports (KABLO MALZEME) koleksiyonu
      {
        name: 'kablo_material_reports',
        type: 'base',
        schema: [
          {
            name: 'ekipKodu',
            type: 'text',
            required: true
          },
          {
            name: 'actionType',
            type: 'select',
            required: true,
            options: {
              values: ['AL', 'KULLAN', 'DEMONTE']
            }
          },
          {
            name: 'items',
            type: 'json',
            required: false
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      },

      // Announcements (Duyurular) koleksiyonu
      {
        name: 'announcements',
        type: 'base',
        schema: [
          {
            name: 'sender',
            type: 'text',
            required: true
          },
          {
            name: 'targetTeam',
            type: 'text',
            required: false
          },
          {
            name: 'title',
            type: 'text',
            required: true
          },
          {
            name: 'message',
            type: 'text',
            required: true
          },
          {
            name: 'timestamp',
            type: 'datetime',
            required: false,
            options: {
              default: 'now'
            }
          }
        ]
      }
    ];

    // Koleksiyonları oluştur
    for (const collection of collections) {
      try {
        console.log(`\n${collection.name} koleksiyonu oluşturuluyor...`);
        
        // Koleksiyon zaten var mı kontrol et
        try {
          await pb.collections.getOne(collection.name);
          console.log(`⚠️ ${collection.name} koleksiyonu zaten mevcut, atlanıyor...`);
          continue;
        } catch (error) {
          // Koleksiyon yok, oluşturmaya devam et
        }

        // Yeni koleksiyon oluştur
        const newCollection = await pb.collections.create(collection);
        console.log(`✅ ${collection.name} koleksiyonu başarıyla oluşturuldu`);
      } catch (error) {
        console.error(`❌ ${collection.name} koleksiyonu oluşturulamadı:`, error.message);
      }
    }

    // Custom endpoint oluştur (PIN ile authentication)
    try {
      console.log('\nCustom endpoint oluşturuluyor...');
      
      // hooks klasörünü kontrol et
      const hooksDir = './pocketbase/hooks';
      if (!require('fs').existsSync(hooksDir)) {
        require('fs').mkdirSync(hooksDir, { recursive: true });
      }

      // auth-with-pin.js dosyasını oluştur
      const authHook = `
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
`;

      require('fs').writeFileSync(`${hooksDir}/auth-with-pin.js`, authHook);
      console.log('✅ Custom endpoint (auth-with-pin) oluşturuldu');
      console.log('⚠️ PocketBase\'i yeniden başlatmanız gerekebilir');
    } catch (error) {
      console.error('❌ Custom endpoint oluşturulamadı:', error.message);
    }

    console.log('\n🎉 Tüm koleksiyonlar başarıyla oluşturuldu!');
    console.log('\nOluşturulan koleksiyonlar:');
    console.log('1. users - Kullanıcı yönetimi');
    console.log('2. reports - Sorun bildirimleri');
    console.log('3. damage_reports - Hasar tespitleri');
    console.log('4. inventory_logs - Envanter kayıtları');
    console.log('5. job_completions - İş tamamlamalar');
    console.log('6. vehicle_logs - Araç kayıtları');
    console.log('7. modem_setups - Modem kurulumlar');
    console.log('8. port_changes - Port değişimleri');
    console.log('9. improvement_reports - İyileştirme bildirimleri');
    console.log('10. improvement_productions - İyileştirme imalatları');
    console.log('11. kablo_material_reports - Kablo malzeme kayıtları');
    console.log('12. announcements - Duyurular');
    
    console.log('\nSonraki adımlar:');
    console.log('1. PocketBase\'i yeniden başlatın');
    console.log('2. Admin panelinden kullanıcıları oluşturun');
    console.log('3. Uygulamayı başlatın ve PocketBase URL\'sini yapılandırın');

  } catch (error) {
    console.error('❌ Hata:', error.message);
  }
}

// Script'i çalıştır
createCollections();