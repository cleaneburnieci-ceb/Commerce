import Image from 'next/image'
import React from 'react'
import { Package } from 'lucide-react'

interface ProductImageProps {
    src: string | null | undefined,
    alt: string,
    heightClass?: string,
    widthClass?: string,
}

const ProductImage: React.FC<ProductImageProps> = ({ src, alt, heightClass, widthClass }) => {
    const hasImage = src && src.trim() !== ''

    return (
        <div className='avatar '>
            <div className={` mask mask-squircle ${heightClass} ${widthClass} bg-base-200 flex justify-center items-center `}>
                {hasImage ? (
                    <Image
                        src={src as string}
                        alt={alt || "Product image"}
                        quality={100}
                        unoptimized={true}
                        className='object-cover'
                        height={500}
                        width={500}
                    />
                ) : (
                    <Package className="w-8 h-8 text-neutral" />
                )}
            </div>
        </div>
    )
}

export default ProductImage
