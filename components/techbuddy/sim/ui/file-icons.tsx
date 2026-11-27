// Windows 11 style file and folder icons (inline SVG, no external assets).
// Shared by every simulation that shows files: Explorer, Office "Abrir",
// attachments, downloads...

export type FileKind = 'folder' | 'image' | 'word' | 'excel' | 'pdf' | 'audio' | 'video' | 'text' | 'zip';

/** "Tipo" column text, as File Explorer shows it in pt-PT. */
export const FILE_TYPE_LABEL: Record<FileKind, string> = {
  folder: 'Pasta de ficheiros',
  image: 'Ficheiro JPG',
  word: 'Documento do Microsoft Word',
  excel: 'Folha de Cálculo do Microsoft Excel',
  pdf: 'Documento PDF do Microsoft Edge',
  audio: 'Ficheiro MP3',
  video: 'Ficheiro MP4',
  text: 'Documento de Texto',
  zip: 'Pasta comprimida (zipada)',
};

export function kindFromName(name: string, isFolder = false): FileKind {
  if (isFolder) return 'folder';
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  if (['jpg', 'jpeg', 'png', 'gif', 'heic'].includes(ext)) return 'image';
  if (['doc', 'docx'].includes(ext)) return 'word';
  if (['xls', 'xlsx'].includes(ext)) return 'excel';
  if (ext === 'pdf') return 'pdf';
  if (['mp3', 'wav', 'm4a'].includes(ext)) return 'audio';
  if (['mp4', 'mov', 'avi'].includes(ext)) return 'video';
  if (ext === 'zip') return 'zip';
  return 'text';
}

export function FolderIcon({ size = 48, open = false }: { size?: number; open?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path d="M4 12a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v3H4z" fill="#E8A92A" />
      <path d={open ? 'M2 19h44l-3 20a3 3 0 0 1-3 2H7a3 3 0 0 1-3-2z' : 'M4 17h40v21a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z'} fill="#FFC83D" />
      <path d="M4 17h40v2H4z" fill="#F5B300" opacity="0.6" />
    </svg>
  );
}

function Page({ size, children, fold = '#d6d6d6' }: { size: number; children?: React.ReactNode; fold?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path d="M10 4h20l10 10v28a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fff" stroke="#bdbdbd" />
      <path d="M30 4v8a2 2 0 0 0 2 2h8" fill={fold} stroke="#bdbdbd" />
      {children}
    </svg>
  );
}

function Badge({ color, letter }: { color: string; letter: string }) {
  return (
    <>
      <rect x="4" y="22" width="20" height="18" rx="2" fill={color} />
      <text x="14" y={letter.length > 1 ? 34.5 : 35.5} textAnchor="middle" fontSize={letter.length > 1 ? 8 : 12} fontWeight="700" fill="#fff" fontFamily="Segoe UI, sans-serif">
        {letter}
      </text>
    </>
  );
}

/** A photo thumbnail placeholder (sky, sun and hills), tinted by `seed`. */
export function PhotoThumb({ size = 48, seed = 0 }: { size?: number; seed?: number }) {
  const skies = ['#7cc4f2', '#f6b78c', '#9fd3c7', '#b9a7e8'];
  const hills = ['#4caf50', '#d98c3f', '#2e8b74', '#6b5bb5'];
  const i = Math.abs(seed) % skies.length;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect x="2" y="8" width="44" height="32" rx="2" fill={skies[i]} stroke="#fff" strokeWidth="2" />
      <circle cx="34" cy="17" r="4" fill="#ffe27a" />
      <path d="M3 38l12-14 9 9 6-6 15 11v1H3z" fill={hills[i]} />
    </svg>
  );
}

export function FileIcon({ kind, size = 48, seed = 0 }: { kind: FileKind; size?: number; seed?: number }) {
  switch (kind) {
    case 'folder':
      return <FolderIcon size={size} />;
    case 'image':
      return <PhotoThumb size={size} seed={seed} />;
    case 'word':
      return (
        <Page size={size}>
          <path d="M28 22h8M28 27h8M28 32h8" stroke="#185abd" strokeWidth="1.5" />
          <Badge color="#185abd" letter="W" />
        </Page>
      );
    case 'excel':
      return (
        <Page size={size}>
          <path d="M27 21h10v14H27zM27 26h10M27 31h10M32 21v14" stroke="#107c41" strokeWidth="1.2" fill="none" />
          <Badge color="#107c41" letter="X" />
        </Page>
      );
    case 'pdf':
      return (
        <Page size={size}>
          <Badge color="#c4314b" letter="PDF" />
        </Page>
      );
    case 'audio':
      return (
        <Page size={size}>
          <path d="M22 34V22l12-3v12" stroke="#e8710a" strokeWidth="2" fill="none" />
          <circle cx="19.5" cy="34" r="3" fill="#e8710a" />
          <circle cx="31.5" cy="31" r="3" fill="#e8710a" />
        </Page>
      );
    case 'video':
      return (
        <Page size={size}>
          <path d="M20 22l12 7-12 7z" fill="#7a3fd1" />
        </Page>
      );
    case 'zip':
      return <FolderIcon size={size} />;
    default:
      return (
        <Page size={size}>
          <path d="M14 20h18M14 25h20M14 30h16M14 35h18" stroke="#8a8a8a" strokeWidth="1.5" />
        </Page>
      );
  }
}
