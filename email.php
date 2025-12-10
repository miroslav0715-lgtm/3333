<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST["name"];
    $phone = $_POST["phone"];
    $dessert = $_POST["dessert"];
    $date = $_POST["date"];
    $message = $_POST["message"];

    $to = "order@sweets-maria.ru";
    $subject = "Новый заказ десерта от $name";
    
    $dessert_names = [
        'cake' => 'Торт (от 2000 ₽)',
        'macarons' => 'Макаруны (1200 ₽/12 шт)',
        'cheesecake' => 'Чизкейк (1800 ₽)',
        'cupcakes' => 'Капкейки (800 ₽/6 шт)'
    ];
    
    $dessert_name = $dessert_names[$dessert] ?? $dessert;
    
    $email_message = "🍰 НОВЫЙ ЗАКАЗ ДЕСЕРТА 🍰\n\n";
    $email_message .= "Имя: $name\n";
    $email_message .= "Телефон: $phone\n";
    $email_message .= "Десерт: $dessert_name\n";
    $email_message .= "Дата получения: $date\n";
    $email_message .= "Пожелания:\n$message\n";
    $email_message .= "\n---\nЗаявка с сайта 'Сласти от Марии'";

    // mail($to, $subject, $email_message);
    
    // Опционально: перенаправление на страницу "Спасибо"
    // header("Location: thank_you.html");
    // exit();
}
?>