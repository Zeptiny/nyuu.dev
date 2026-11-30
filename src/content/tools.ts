/**
 * Every tool the page names, in the stack and in the projects' tags. A name that isn't here fails
 * the type check, so a typo can't slip into a list.
 */
export type ToolName =
  | "Python"
  | "Go"
  | "C++"
  | "C"
  | "Bash"
  | "Java"
  | "TypeScript"
  | "Hetzner"
  | "Scaleway"
  | "Oracle"
  | "DigitalOcean"
  | "AWS"
  | "AWS S3"
  | "Docker"
  | "Kubernetes"
  | "Linux"
  | "PostgreSQL"
  | "MariaDB"
  | "MySQL"
  | "Zabbix"
  | "Prometheus"
  | "Grafana"
  | "Ansible"
  | "FastAPI"
  | "React"
  | "rclone"
  | "restic";
