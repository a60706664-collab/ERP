# MODA UZ — Kiyim-kechak ERP Tizimi

## Loyiha tarkibi

```
moda-uz-full/
├── frontend/               ← Vebsayt (HTML + CSS + JS)
│   ├── index.html          ← Asosiy sahifa + ERP panel
│   ├── style.css           ← Barcha stillar
│   └── script.js           ← ERP logikasi
├── nginx/
│   └── nginx.conf          ← Nginx sozlamalari
├── .github/
│   └── workflows/
│       └── deploy.yml      ← CI/CD Pipeline (GitHub Actions)
├── Dockerfile              ← Docker image
├── docker-compose.yml      ← Local ishlatish uchun
├── task-definition.json    ← AWS ECS Task Definition
└── README.md
```

## ERP Modullari

| Modul | Funksiya |
|-------|----------|
| Dashboard | Statistika, buyurtmalar, ombor holati |
| Mahsulotlar | Qo'shish, tahrirlash, narx/ombor |
| Buyurtmalar | Status kuzatuv, mijoz ma'lumoti |
| Ombor | Zaxira holati, ogohlantirish |
| Mijozlar | Ro'yxat, xarid tarixi |
| Hisobotlar | Kategoriya va oylik sotuv |

## CI/CD Pipeline bosqichlari

```
GitHub Push → Test → Build Docker → Push ECR → Deploy ECS
```

## AWS Deployment

### 1. GitHub Secrets qo'shing
```
AWS_ACCESS_KEY_ID      = IAM user access key
AWS_SECRET_ACCESS_KEY  = IAM user secret key
```

### 2. ECR Repository yarating
```bash
aws ecr create-repository --repository-name moda-uz --region us-east-1
```

### 3. ECS Cluster yarating
```bash
aws ecs create-cluster --cluster-name moda-uz-cluster
```

### 4. task-definition.json da ACCOUNT_ID ni almashtiring
```bash
# 123456789012 → sizning AWS Account ID ingiz
```

### 5. GitHub ga push qiling
```bash
git init
git add .
git commit -m "Initial commit — MODA UZ ERP"
git remote add origin https://github.com/YOUR_USERNAME/moda-uz.git
git push origin main
```

### 6. Pipeline avtomatik ishlaydi
- Test ✅
- Docker build ✅
- ECR push ✅
- ECS deploy ✅

## Local ishlatish

```bash
docker-compose up -d
# http://localhost ochiladi
```

## Texnologiyalar

- Frontend: HTML5, CSS3, Vanilla JavaScript
- Server: Nginx Alpine (Docker)
- CI/CD: GitHub Actions
- Cloud: AWS ECS Fargate + ECR + ALB + CloudWatch
