# PassGen

Премиальный лендинг генератора паролей (Kali Linux Edition) — воссоздание https://passgen-xzan.arcada.app

## Запуск

```bash
cd passgen
npm install
npm run dev
```

Откройте http://localhost:5173

## Сборка

```bash
npm run build
npm run preview
```

## Возможности

- Локальная генерация паролей через `crypto.getRandomValues`
- Оценка энтропии и времени взлома
- Проверка утечек (Have I Been Pwned, k-anonymity)
- Секция скачивания Android APK
- 6 тем оформления (Kali по умолчанию)
- Адаптивная мобильная и десктопная версии
