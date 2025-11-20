# School Portal 

Современный веб-портал для школы, разработанный для управления новостями, списком учителей, успеваемостью учеников и оплаты контрактов.

##  Технологический стек

* **Backend:** Django, Django REST Framework (DRF), PostgreSQL
* **Frontend:** React, Vite, Tailwind CSS, Axios
* **Безопасность:** .env для управления секретами

##  Как запустить проект локально

### Предварительные требования
* Python 3.10+
* Node.js 20+
* PostgreSQL

### 1. Настройка Бэкенда (Django)

1.  Клонируйте репозиторий и перейдите в папку проекта:
    ```bash
    git clone [https://github.com/ТВОЙ_НИК/school-portal.git](https://github.com/ТВОЙ_НИК/school-portal.git)
    cd school-portal
    ```

2.  Создайте и активируйте виртуальное окружение:
    ```bash
    python -m venv .venv
    source .venv/bin/activate  # Для Linux/Mac
    # .venv\Scripts\activate   # Для Windows
    ```

3.  Установите зависимости:
    ```bash
    pip install -r requirements.txt
    ```

4.  Создайте файл `.env` в корне бэкенда и добавьте настройки базы данных (см. пример ниже).

5.  Примените миграции и создайте суперпользователя:
    ```bash
    python manage.py migrate
    python manage.py createsuperuser
    ```

6.  Запустите сервер:
    ```bash
    python manage.py runserver
    ```

### 2. Настройка Фронтенда (React)

1.  Откройте новый терминал и перейдите в папку фронтенда:
    ```bash
    cd frontend
    ```

2.  Установите зависимости:
    ```bash
    npm install
    ```

3.  Запустите сервер разработки:
    ```bash
    npm run dev
    ```

Frontend будет доступен по адресу: `http://localhost:5173`

---

## 🔐 Переменные окружения (.env)

**Внимание:** Файл `.env` не включен в репозиторий в целях безопасности.
Создайте его вручную рядом с `manage.py`. Пример структуры:

```env
DEBUG=True
SECRET_KEY=ваш_секретный_ключ
DB_NAME=school_db
DB_USER=postgres
DB_PASSWORD=ваш_пароль
DB_HOST=localhost
DB_PORT=5432