import Image from "next/image";
import Link from "next/link";

export default function Brand({ className, src, alt, linkTo }: { className?: string; src: string; alt: string; linkTo: string }) {
    return (
        <Link href={linkTo} className={`inline-block ${className ?? ""}`}>
            <Image
                src={src}
                alt={alt}
                width={150}
                height={39}
                className="h-auto w-[150px] lg:w-[200px]"
                preload
            />
        </Link>
    );
}