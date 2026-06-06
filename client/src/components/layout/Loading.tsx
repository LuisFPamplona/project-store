interface Props {
  fullScreen?: boolean;
  className?: string;
}

function Loading({ fullScreen = false, className = "" }: Props) {
  const wrapperClassName = fullScreen
    ? "min-h-screen w-full flex items-center justify-center"
    : "w-full flex items-center justify-center";
  return (
    <>
      <div className={`${wrapperClassName} ${className}`.trim()}>LOADING</div>
    </>
  );
}

export default Loading;
