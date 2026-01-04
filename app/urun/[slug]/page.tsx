import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ProductDetail } from '@/components/products/product-detail'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  
  const { data: product } = await supabase
    .from('products')
    .select('name, seo_title, seo_description, main_image_url, description')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()

  if (!product) {
    return {
      title: 'Ürün Bulunamadı',
    }
  }

  return {
    title: product.seo_title || product.name,
    description: product.seo_description || product.description || '',
    openGraph: {
      title: product.name,
      description: product.description || '',
      images: product.main_image_url ? [product.main_image_url] : [],
    },
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()

  if (!product) {
    notFound()
  }

  // Fetch product images
  const { data: images } = await supabase
    .from('product_images')
    .select('*')
    .eq('product_id', product.id)
    .order('order_index', { ascending: true })

  // Fetch variants
  const { data: variants } = await supabase
    .from('product_variants')
    .select('*')
    .eq('product_id', product.id)
    .eq('is_active', true)
    .order('size', { ascending: true })

  // Fetch color variants if group_id exists
  let colorVariants: any[] = []
  if (product.group_id) {
    const { data: groupProducts } = await supabase
      .from('products')
      .select('id, name, slug, main_image_url, group_id')
      .eq('group_id', product.group_id)
      .eq('is_active', true)
      .neq('id', product.id)

    if (groupProducts) {
      colorVariants = groupProducts
    }
  }

  return (
    <ProductDetail
      product={product}
      images={images || []}
      variants={variants || []}
      colorVariants={colorVariants}
    />
  )
}

