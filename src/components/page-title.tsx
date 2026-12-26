interface Props {
  title: string;
  children?: React.ReactNode;
}

export function PageTitle({ title, children }: Props) {
  return (
    <header className="page-title">
      <div className="wrap">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </header>
  );
}
