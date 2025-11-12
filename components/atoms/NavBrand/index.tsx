import useMobileDeviceDetection from 'hooks/useMobileDetection'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const NavBrand = () => {
  const isMobile = useMobileDeviceDetection()
  return (
    <>
      <div
        className={`select-none ${
          isMobile ? 'cursor-default' : 'cursor-pointer'
        }`}
      >
        <Link href="/" passHref>
  <div className="flex items-center gap-2 w-fit h-fit text-white">
    <span className="text-lg font-semibold tracking-wide">
      Cempaq Digital Nusantara.
    </span>
  </div>
</Link>

      </div>
    </>
  )
}

export default NavBrand
