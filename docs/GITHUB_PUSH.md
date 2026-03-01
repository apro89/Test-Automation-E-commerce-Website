# Как залить проект на GitHub

## 1. Создать репозиторий на GitHub

1. Зайдите на [github.com](https://github.com) и войдите в аккаунт.
2. Нажмите **"+"** → **"New repository"**.
3. Укажите:
   - **Repository name:** например `Test-Automation-for-E-commerce-Website` или `saucedemo-e2e`.
   - **Public**.
   - **Не** ставьте галочки "Add a README" / "Add .gitignore" — у вас уже есть локальный проект.
4. Нажмите **"Create repository"**.

## 2. Подключить remote и отправить код

В терминале из папки проекта выполните (подставьте свой URL):

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Пример:** если ваш логин `oleksii` и репозиторий `saucedemo-e2e`:

```bash
git remote add origin https://github.com/oleksii/saucedemo-e2e.git
git branch -M main
git push -u origin main
```

Если используете **SSH**:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## 3. Дальнейшие обновления

После изменений в проекте:

```bash
git add -A
git commit -m "Описание изменений"
git push
```

---

**Примечание:** Файл `.env` в проекте в `.gitignore` и в репозиторий не попадёт. В репо есть только `.env.example` — шаблон переменных окружения.
