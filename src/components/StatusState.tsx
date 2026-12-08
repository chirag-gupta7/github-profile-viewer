interface StatusStateProps {
  title: string;
  message?: string;
}

export default function StatusState({ title, message }: StatusStateProps) {
  return (
    <section className="panel status-state">
      <h3>{title}</h3>
      {message ? <p>{message}</p> : null}
    </section>
  );
}
