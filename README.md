# Film Öneri Sistemi

Kullanıcı puanlarından öğrenen bir film öneri sistemi. Sitede slider'dan bir film seçildiğinde, PySpark ile eğitilmiş bir **ALS (Alternating Least Squares)** modeli o seçime göre benzer filmler önerir ve bunlar "Recommendation for you" bölümünde posterleriyle gösterilir.

- **Frontend:** React 19, React Router 5, Swiper, Bootstrap
- **Backend:** Django 5, Django REST Framework, JWT (SimpleJWT)
- **Model:** PySpark ALS (rank 40), sunucuda numpy ile çalıştırılır
- **Veri:** MovieLens 1M (kullanıcılar, filmler, puanlar) + TMDB poster görselleri

> Not: Klasör adı `Clothes_recommendation_system` olsa da proje bir **film** öneri sistemidir.

## Nasıl çalışır?

1. Ana sayfa, backend'den filmleri çeker ve slider'da gösterir.
2. Kullanıcı bir postere tıklar, frontend seçilen filmi `POST /api/movie/` ile Django'ya gönderir.
3. Backend, ALS modelinin kullanıcı ve film faktör matrislerini kullanarak en yüksek tahmini puana sahip filmleri hesaplar:
   - Seçilen kaydın kullanıcısı modelde varsa: `tahmin = kullanıcı_vektörü · film_vektörü`
   - Yoksa: seçilen filme vektörü en benzer (kosinüs benzerliği) filmler
4. Öneriler posterleriyle birlikte sayfanın alt kısmında listelenir.

Model Spark ile eğitilir, ama sunucu modeli Spark olmadan okur. ALS modeli iki parquet matrisinden oluştuğu için ([utils.py](recommendation-backend/movie_project/movie_project_app/utils.py)) bunları pandas ile yükleyip skorları numpy ile hesaplar. Böylece sunucuyu çalıştırmak için Java veya Hadoop gerekmez.

## Proje yapısı

```
├── frontend/movie-recommendation-site/   React uygulaması
│   └── src/
│       ├── pages/          Home, Banner (slider), Schedule (öneriler), Header
│       ├── components/     MovieSwiper, MovieContent, Login, ...
│       └── services/movieService.js   Backend API istemcisi
│
├── recommendation-backend/movie_project/   Django backend (aktif olan)
│   ├── movie_project/      Ayarlar ve URL'ler
│   ├── movie_project_app/
│   │   ├── views.py        API endpoint'leri
│   │   ├── utils.py        ALS modelinden öneri üretimi
│   │   ├── models/model/   Eğitilmiş ALS modeli (parquet)
│   │   ├── dataset/        users.csv, movies.csv, ratings.csv, ...
│   │   ├── tests.py        Model eğitim betiği (PySpark)
│   │   └── management/commands/load_movies.py   CSV'yi veritabanına yükler
│   ├── db.sqlite3          Filmlerin yüklü olduğu veritabanı
│   └── requirements.txt
│
├── backend/                Eski Django denemesi (kullanılmıyor)
├── Recommendation_system.py, main.py   İlk PySpark deneme betikleri
└── PDFs/                   Kaynak doküman
```

## Gereksinimler

- Python 3.10
- Node.js 20 ve npm
- (Sadece modeli yeniden eğitmek için) Java 11 ve PySpark

## Kurulum ve çalıştırma

### 1. Backend

```powershell
cd recommendation-backend\movie_project
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

Backend `http://localhost:8000` adresinde çalışır. `db.sqlite3` filmlerle dolu gelir, ek bir veri yüklemesi gerekmez.

### 2. Frontend

Ayrı bir terminalde:

```powershell
cd frontend\movie-recommendation-site
npm install
npm start
```

Site `http://localhost:3000` adresinde açılır. Önerilerin gelmesi için backend'in de çalışıyor olması gerekir.

## API

| Metot | Adres | Açıklama |
|-------|-------|----------|
| `GET` | `/api/movies/?limit=20` | Film listesi (`limit` isteğe bağlı) |
| `POST` | `/api/movie/` | Seçilen film için öneri döndürür |
| `POST` | `/api/token` | Kullanıcı adı ve şifreyle JWT alır |
| `POST` | `/api/token/refresh/` | JWT yeniler |
| — | `/admin/` | Django yönetim paneli |

`POST /api/movie/` örneği:

```json
// İstek
{ "id": 3, "n": 10 }

// Cevap
{
  "status": "success",
  "movie_id": 3,
  "movie_title": "Toy Story (1995)",
  "recommendations": [
    { "movieId": 527, "title": "Schindler's List (1993)", "poster_path": "https://image.tmdb.org/...", ... }
  ]
}
```

`id` veritabanındaki bir film kaydını belirtir. Kayıt yoksa `userId` ve/veya `movieId` de gönderilebilir. `n` kaç öneri döneceğini belirler (varsayılan 10).

Film endpoint'leri girişsiz kullanılabilir. Diğer endpoint'ler JWT ister.

## Modeli yeniden eğitme

[tests.py](recommendation-backend/movie_project/movie_project_app/tests.py) betiği MovieLens puanlarıyla ALS modelini eğitir. Rank, maxIter ve regParam için 5 katlı çapraz doğrulama ile grid search yapar ve en iyi modeli kaydeder:

```powershell
cd recommendation-backend\movie_project
python movie_project_app\tests.py
```

Betik modeli `movie_project_app/recommendation_model` klasörüne kaydeder. Sunucu ise modeli `movie_project_app/models/model` klasöründen okur. Yeni modeli kullanmak için kaydedilen klasörün içeriğini oraya kopyalayın.

Veritabanını CSV'den yeniden doldurmak için:

```powershell
python manage.py load_movies
```

Bu iki işlem Spark kullandığı için Java 11 gerektirir.

## Windows notları

- **Spark ve `hadoop.dll`:** Windows'ta Spark ile model kaydetmek veya okumak için `HADOOP_HOME\bin` klasöründe `winutils.exe` ile birlikte `hadoop.dll` de bulunmalıdır. Yoksa `UnsatisfiedLinkError ... NativeIO$Windows.access0` hatası alınır. Bu sadece eğitim ve `load_movies` için gereklidir, sunucuyu çalıştırmak için gerekmez.
- **`npm start` hatası:** `Cannot find module ...\Unity\...\npm-cli.js` gibi bir hata alırsanız, PATH'te gerçek Node.js yerine başka bir programın (örneğin Unity'nin) npm'i bulunuyordur. `C:\Program Files\nodejs` klasörünü PATH'in başına ekleyip terminali (veya VS Code'u) yeniden açın.
