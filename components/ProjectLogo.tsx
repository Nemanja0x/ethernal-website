import Image from 'next/image';

export default function ProjectLogo({ file }: { file: string }) {
  return <Image className="project-logo" src={`/images/projects/${file}`}
    width={96} height={72} alt="" unoptimized />;
}
