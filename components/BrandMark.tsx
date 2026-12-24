import Image from 'next/image';
export default function BrandMark() { return <a className="brand" href="/" aria-label="Ethernal home"><Image src="/brand/ethernal-symbol-gradient.png" alt="" width={42} height={42} priority /><span>ethernal</span></a>; }
