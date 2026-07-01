##Carlos Felipe Henriquez ##

erDiagram
    USUARIOS {
        int id PK
        string nombre
        string email
        string contrasena
        string rol
        timestamp creado_en
    }

    CATEGORIAS {
        int id PK
        string nombre
        string descripcion
    }

    PRODUCTOS {
        int id PK
        string nombre
        string descripcion
        numeric precio
        int categoria_id FK
    }

    STOCK {
        int producto_id PK
        int cantidad
    }

    PEDIDOS {
        int id PK
        int usuario_id FK
        date fecha
        string estado
        numeric total
    }

    PEDIDO_DETALLE {
        int id PK
        int pedido_id FK
        int producto_id FK
        int cantidad
        numeric precio_unitario
        numeric subtotal
    }

    USUARIOS ||--o{ PEDIDOS : realiza
    CATEGORIAS ||--o{ PRODUCTOS : contiene
    PRODUCTOS ||--|| STOCK : tiene
    PEDIDOS ||--o{ PEDIDO_DETALLE : incluye
    PRODUCTOS ||--o{ PEDIDO_DETALLE : vendido