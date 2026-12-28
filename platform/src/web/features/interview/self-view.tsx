import { useEffect, useRef } from "react";

/** The student's own camera, like in a mirror. The picture is shown here and goes nowhere else. */
export function SelfView({ stream }: { stream: MediaStream }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (video.current) video.current.srcObject = stream;
  }, [stream]);
  return <video ref={video} autoPlay muted playsInline className="size-full -scale-x-100 object-cover" />;
}
