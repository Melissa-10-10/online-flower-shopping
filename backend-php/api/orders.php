<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $data = json_decode(file_get_contents('php://input'), true);
        
        // Validate required fields
        if (empty($data['customerName']) || empty($data['contactPhone']) || 
            empty($data['deliveryAddress']) || empty($data['deliveryDate']) || 
            empty($data['items']) || empty($data['momoPhone'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Missing required fields']);
            exit();
        }

        // Calculate total
        $catalog = [
            'rose-bouquet' => 45000,
            'sunny-mix' => 32000,
            'orchid-duo' => 58000,
            'pastel-dream' => 39000,
            'tulip-burst' => 35000,
            'lily-elegance' => 42000,
            'carnation-bundle' => 28000,
            'lavender-field' => 36000,
        ];

        $totalAmount = 0;
        foreach ($data['items'] as $item) {
            if (isset($catalog[$item['productId']])) {
                $totalAmount += $catalog[$item['productId']] * $item['quantity'];
            }
        }

        // Generate order ID
        $orderId = bin2hex(random_bytes(16));

        // Insert order
        $stmt = $db->prepare("
            INSERT INTO orders (id, customer_name, contact_phone, delivery_address, 
                              delivery_date, momo_phone, total_amount, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
        ");

        $stmt->execute([
            $orderId,
            $data['customerName'],
            $data['contactPhone'],
            $data['deliveryAddress'],
            $data['deliveryDate'],
            $data['momoPhone'],
            $totalAmount
        ]);

        // Insert order items
        $itemStmt = $db->prepare("
            INSERT INTO order_items (order_id, product_id, quantity, price, message)
            VALUES (?, ?, ?, ?, ?)
        ");

        foreach ($data['items'] as $item) {
            if (isset($catalog[$item['productId']])) {
                $price = $catalog[$item['productId']];
                $itemStmt->execute([
                    $orderId,
                    $item['productId'],
                    $item['quantity'],
                    $price,
                    $item['message'] ?? null
                ]);
            }
        }

        // Return order
        $orderStmt = $db->prepare("SELECT * FROM orders WHERE id = ?");
        $orderStmt->execute([$orderId]);
        $order = $orderStmt->fetch();

        $itemsStmt = $db->prepare("SELECT * FROM order_items WHERE order_id = ?");
        $itemsStmt->execute([$orderId]);
        $order['items'] = $itemsStmt->fetchAll();

        http_response_code(201);
        echo json_encode($order);

    } catch (Exception $e) {
        error_log("Error creating order: " . $e->getMessage());
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create order']);
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmt = $db->query("
            SELECT o.*, 
                   JSON_ARRAYAGG(
                       JSON_OBJECT(
                           'id', oi.id,
                           'productId', oi.product_id,
                           'quantity', oi.quantity,
                           'price', oi.price,
                           'message', oi.message
                       )
                   ) as items
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            GROUP BY o.id
            ORDER BY o.created_at DESC
        ");
        
        $orders = $stmt->fetchAll();
        
        // Parse JSON items
        foreach ($orders as &$order) {
            $order['items'] = json_decode($order['items'] ?? '[]', true);
        }
        
        echo json_encode(['orders' => $orders]);
    } catch (Exception $e) {
        error_log("Error fetching orders: " . $e->getMessage());
        http_response_code(500);
        echo json_encode(['error' => 'Failed to fetch orders']);
    }
}
?>



