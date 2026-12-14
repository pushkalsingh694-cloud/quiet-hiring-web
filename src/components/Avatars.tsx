import Image from "next/image";

export default function Avatars({ people }: { people: ("advisor" | "candidate")[] }) {
  return (
    <div className="flex justify-center -space-x-3" aria-hidden="true">
      {people.map(person => (
        <Image
          key={person}
          src={`/images/${person}.webp`}
          width={88}
          height={88}
          alt=""
          className="size-20 rounded-full border-4 border-white shadow-lg transition-transform hover:-translate-y-1 motion-reduce:transition-none"
        />
      ))}
    </div>
  );
}
