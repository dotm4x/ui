'use client'

import dynamic from 'next/dynamic'

// Each is for one page and brings the whole library, so no other page downloads it. The split
// only happens from a client file.
export const AvatarEditor = dynamic(() => import('./avatar-editor.tsx'))
export const IconGallery = dynamic(() => import('./icon-gallery.tsx'))
