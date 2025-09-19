export interface OrderItem {
    id: string
    product_id: string
    product_option_id?: string
    product_name: string
    product_image: string
    product_type: string
    sku: string
    selling_price: number
    max_retail_price: number
    tax_amount: number
    tax_rate: number
    quantity: number
    sub_total: number
    total: number
    booking_required: boolean
    document_required: boolean
}

export interface DeliveryAddress {
    id: string
    store_id: string
    type: string
    name: string
    formatted_address: string
    street1: string
    street2: string
    city: string
    state: string
    postal_code: string
    country: string
    landmark: string
    latitude: number
    longitude: number
    placeId: string
    rating: number
    userRatingsTotal: number
    contact_info: {
        email: string
        phone: string
        whatsapp: string
        facebook: string
        instagram: string
        twitter: string
        linkedin: string
    }
    is_active: boolean
    is_default: boolean

    metadata: {
        created_at: number
        updated_at: number
        created_by: string
        updated_by: string
    }
}

export interface Order {
    id: string
    order_number: string
    customer_id: string
    store_id: string
    store_location_id: string
    store_domain: string
    store_order_number: string
    order_status: string
    payment_status: string
    delivery_status: string
    payment_method: string
    delivery_type: string
    delivery_address: DeliveryAddress
    order_items: OrderItem[]
    item_total: number
    total_tax_amount: number
    delivery_fee: number
    discount_amount: number
    total_amount: number
    order_notes: string
    metadata: {
        created_at: number
        updated_at: number
        created_by: string
        updated_by: string
    }
}

export interface OrdersResponse {
    orders: Order[]
    total: number
}
