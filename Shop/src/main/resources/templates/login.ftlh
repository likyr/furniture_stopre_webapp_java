<!DOCTYPE html>
<html>
<head>
    <title>Application</title>
        <link rel="stylesheet" type="text/css" href="/style.css"> <!-- Подключение CSS -->
                 <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"> <!-- Подключение Font Awesome -->


</head>
<body>
 <a href="/" class="home-icon" title="На главную страницу">
        <i class="fas fa-home"></i> <!-- Иконка дома -->
    </a>
<h1>Application</h1><hr>
<h4>Авторизация</h4>
<form action="/login" method="post">
    Эл. почта: <input type="email" name="username"><br><br>
    Пароль: <input type="password" name="password"><br><br>
    <input type="hidden" name="_csrf" value="${_csrf.token}">
    <input type="submit" value="Вход"/>
</form>
<a href="/registration">Зарегистрироваться</a>
</body>
</html>