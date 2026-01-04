import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createIyzicoClient } from '@/lib/payment/iyzico'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const body = await request.json()
    const { paymentMethod, cartItems, address, billingAddress } = body

    // Calculate totals
    const subtotal = cartItems.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    )
    const shippingCost = subtotal >= 1000 ? 0 : 50 // Example shipping cost
    const total = subtotal + shippingCost

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user?.id || null,
        guest_email: !user ? address.email : null,
        guest_phone: !user ? address.phone : null,
        shipping_address: address,
        billing_address: billingAddress || address,
        subtotal,
        shipping_cost: shippingCost,
        total_amount: total,
        payment_method: paymentMethod,
        order_status: 'pending',
        payment_status: 'pending',
      })
      .select()
      .single()

    if (orderError) {
      return NextResponse.json({ error: orderError.message }, { status: 400 })
    }

    // Create order items
    const orderItems = cartItems.map((item: any) => ({
      order_id: order.id,
      variant_id: item.variantId,
      product_id: item.productId,
      product_name: item.productName,
      variant_size: item.size,
      variant_color: item.color,
      quantity: item.quantity,
      unit_price: item.price,
      total_price: item.price * item.quantity,
    }))

    await supabase.from('order_items').insert(orderItems)

    // Process payment
    if (paymentMethod === 'card') {
      const iyzico = createIyzicoClient()
      // Payment processing logic here
      // This is a simplified version
    }

    return NextResponse.json({ orderId: order.id, orderNumber: order.order_number })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

