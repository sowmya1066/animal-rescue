import { type ClassValue, clsx } from 'clsx';
import { format, formatDistanceToNow } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM dd, yyyy');
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'MMM dd, yyyy HH:mm');
}

export function formatRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function getConditionBadgeClass(condition: string): string {
  switch (condition) {
    case 'healthy':
      return 'bg-success-100 text-success-800 border-success-200';
    case 'injured':
      return 'bg-danger-100 text-danger-800 border-danger-200';
    case 'sick':
      return 'bg-warning-100 text-warning-800 border-warning-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

export function getTypeBadgeClass(isStray: boolean): string {
  return isStray
    ? 'bg-warning-100 text-warning-800 border-warning-200'
    : 'bg-success-100 text-success-800 border-success-200';
}

export function formatConfidence(confidence: number): string {
  return `${Math.round(confidence * 100)}%`;
}

export function getConfidenceColor(confidence: number): string {
  if (confidence >= 0.8) return 'text-success-600';
  if (confidence >= 0.6) return 'text-warning-600';
  return 'text-danger-600';
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp'];
  const maxSize = 16 * 1024 * 1024; // 16MB

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Please select a valid image file (JPG, PNG, GIF, BMP)',
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'File size must be less than 16MB',
    };
  }

  return { valid: true };
}

export function createImagePreview(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

export function getLocationFromCoords(lat: number, lng: number): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
      return;
    }

    // Use reverse geocoding service
    fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`)
      .then(response => response.json())
      .then(data => {
        if (data.locality) {
          resolve(`${data.locality}, ${data.principalSubdivision}, ${data.countryName}`);
        } else {
          resolve(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
        }
      })
      .catch(() => {
        resolve(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
      });
  });
}
