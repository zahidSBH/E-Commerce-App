import { CLOUDINARY_UPLOAD_URL, CLOUDINARY_UPLOAD_PRESET } from '@/config/cloudinary';

 
export const uploadProfileImage = async (uid, uri) => {
  if (!uid || !uri) return { data: null, error: 'Invalid data.' };

  try {
    const extension = uri.split('.').pop()?.toLowerCase();
    const mimeMap = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      webp: 'image/webp',
    };
    const contentType = mimeMap[extension] || 'image/jpeg';
    const fileName = `avatar_${uid}.${extension || 'jpg'}`;

    const formData = new FormData();
    formData.append('file', { uri, type: contentType, name: fileName });
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
 
    formData.append('public_id', `avatars/${uid}_${Date.now()}`); 

    const response = await fetch(CLOUDINARY_UPLOAD_URL, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Cloudinary upload error:', data);
      return { data: null, error: data?.error?.message || 'Upload failed.' };
    }

  
    const cacheBustedUrl = `${data.secure_url}?t=${Date.now()}`;
    return { data: cacheBustedUrl, error: null };
  } catch (err) {
    console.error('Upload profile image error:', err);
    return { data: null, error: 'Failed to upload image.' };
  }
};
