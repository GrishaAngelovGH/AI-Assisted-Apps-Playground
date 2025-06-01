"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Plus, Minus, X, Trash2 } from "lucide-react"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
  size?: string
  color?: string
}

export default function ShoppingCartPreview() {
  const [isOpen, setIsOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      name: "Wireless Bluetooth Headphones",
      price: 99.99,
      quantity: 1,
      image: "/placeholder.svg?height=80&width=80",
      color: "Black",
    },
    {
      id: "2",
      name: "Smart Fitness Watch",
      price: 249.99,
      quantity: 2,
      image: "/placeholder.svg?height=80&width=80",
      color: "Silver",
      size: "42mm",
    },
    {
      id: "3",
      name: "USB-C Charging Cable",
      price: 19.99,
      quantity: 3,
      image: "/placeholder.svg?height=80&width=80",
      color: "White",
    },
  ])

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(id)
      return
    }
    setCartItems((items) => items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08 // 8% tax
  const shipping = subtotal > 50 ? 0 : 9.99
  const total = subtotal + tax + shipping

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Demo Header with Cart Button */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="bg-white rounded-lg shadow-sm p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">TechStore</h1>
          <div className="relative">
            <Button variant="outline" size="sm" onClick={() => setIsOpen(!isOpen)} className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Shopping Cart Preview */}
      <div className="max-w-md mx-auto">
        <Card className={`transition-all duration-300 ${isOpen ? "shadow-lg" : "shadow-sm"}`}>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Shopping Cart
                {totalItems > 0 && <Badge variant="secondary">{totalItems} items</Badge>}
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {cartItems.length === 0 ? (
              /* Empty Cart State */
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">Your cart is empty</p>
                <Button className="w-full">Continue Shopping</Button>
              </div>
            ) : (
              <>
                {/* Cart Items */}
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md bg-white"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-gray-900 truncate">{item.name}</h4>

                        <div className="flex gap-2 mt-1">
                          {item.color && <span className="text-xs text-gray-500">Color: {item.color}</span>}
                          {item.size && <span className="text-xs text-gray-500">Size: {item.size}</span>}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-6 w-6 p-0 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>

                            <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>

                            <Button
                              variant="outline"
                              size="sm"
                              className="h-6 w-6 p-0 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Cart Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span>
                      {shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>

                  {shipping > 0 && <p className="text-xs text-gray-500">Free shipping on orders over $50</p>}

                  <Separator />

                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-2">
                  <Button className="w-full" size="lg">
                    Checkout
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    View Cart
                  </Button>
                </div>

                {/* Promo Code */}
                <div className="pt-2">
                  <details className="group">
                    <summary className="text-sm text-blue-600 cursor-pointer hover:text-blue-800">
                      Have a promo code?
                    </summary>
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter code"
                        className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <Button size="sm" variant="outline">
                        Apply
                      </Button>
                    </div>
                  </details>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Demo Content */}
      <div className="max-w-6xl mx-auto mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <img
                src="/placeholder.svg?height=200&width=300"
                alt="Laptop"
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h3 className="font-semibold mb-2">Premium Laptop</h3>
              <p className="text-gray-600 text-sm mb-2">High-performance laptop for professionals</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">$1,299.99</span>
                <Button size="sm">Add to Cart</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <img
                src="/placeholder.svg?height=200&width=300"
                alt="Smartphone"
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h3 className="font-semibold mb-2">Latest Smartphone</h3>
              <p className="text-gray-600 text-sm mb-2">Cutting-edge mobile technology</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">$899.99</span>
                <Button size="sm">Add to Cart</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <img
                src="/placeholder.svg?height=200&width=300"
                alt="Tablet"
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h3 className="font-semibold mb-2">Pro Tablet</h3>
              <p className="text-gray-600 text-sm mb-2">Perfect for creativity and productivity</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">$649.99</span>
                <Button size="sm">Add to Cart</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
