<!DOCTYPE html>
<html>
<head>
    <title>Корзина</title>
    <link rel="stylesheet" type="text/css" href="/style.css"> <!-- Подключение CSS -->
         <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"> <!-- Подключение Font Awesome -->

</head>
<body>
 <a href="/" class="home-icon" title="На главную страницу">
        <i class="fas fa-home"></i> <!-- Иконка дома -->
    </a>
<h1>Корзина</h1>
<table>
    <tr>
        <th>Продукт</th>
        <th>Цена</th>
    </tr>
    <#if cart?? && cart.items?? && cart.items?has_content>
        <#list cart.items as item>
            <tr>
                <td>${item.product.title}</td>
                <td>${item.product.price}</td>
            <td>
                                    <form action="/cart/remove/${item.product.id}" method="post" style="display:inline;">
                                        <input type="hidden" name="_csrf" value="${_csrf.token}">
                                        <input type="submit" class="remove-button" value="Удалить">
                                    </form>
                                </td>
            </tr>
        </#list>
    <#else>
        <p>Корзина пуста или недоступна.</p>
    </#if>
</table>
</body>
</html>