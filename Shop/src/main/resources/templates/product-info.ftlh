<!DOCTYPE html>
<html>
<head>
    <title>Shop</title>
     <link rel="stylesheet" type="text/css" href="/style.css"> <!-- Подключение CSS -->
         <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"> <!-- Подключение Font Awesome -->
</head>
<body>
     <a href="/" class="home-icon" title="На главную страницу">
            <i class="fas fa-home"></i> <!-- Иконка дома -->
        </a>
<h1>Application</h1><hr>
<h4>Подробная информация о товаре:</h4>
<#list images as img>
    <img src="/images/${img.id}" height="60px"/><br><br>
</#list>
<b>Название товара: </b>${product.title}<br>
<b>Описание товара: </b>${product.description}<br>
<b>Цена: </b>${product.price}<br>
<b>Город: </b>${product.city}<br>
<b>Имя автора: </b><a href="/user/${product.user.id}">${product.user.name}</a><br>
<!-- Форма для добавления товара в корзину -->
<#if user?? && user.email?? && user.isUser()>
<form action="/cart/add/${product.id}" method="post">
    <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}"/>
    <input type="hidden" name="productId" value="${product.id}"/>
    <label for="quantity">Количество:</label>
    <input type="number" id="quantity" name="quantity" min="1" value="1" required/>
    <button type="submit">Добавить в корзину</button>
</form>
</#if>
<#if user?? && user.email?? && user.isAdmin()>
        <form action="/product/delete/${product.id}" method="post" style="display: inline;">
            <input type="hidden" name="_csrf" value="${_csrf.token}">
            <input type="submit" value="Удалить" class="button" style="width: 200px; padding: 20px 20px;"/>
        </form>
    </#if>
</body>
</html>