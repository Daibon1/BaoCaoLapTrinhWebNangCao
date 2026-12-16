import { savedJobAction } from "../../services/jobService";

export default function SaveJobForm({ jobId, children }) {
  return <form action={savedJobAction(jobId)} method="POST">{children}</form>;
}
