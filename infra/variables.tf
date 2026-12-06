variable "image" {
  description = "Container image of the notes service: registry, name and a full commit SHA."
  type        = string
  default     = "ghcr.io/monkeprogrammer01/notes:909b0c1af8c58bd44067efa22eee37edc79e2ca1"
}

variable "internal_port" {
  description = "The port my service listens on inside the container - the contract's PORT"
  type        = number
  default     = 8080
}

variable "host_port" {
  description = "The port on my laptop: http://localhost:<host_port>/healthz"
  type        = number
  default     = 8080
}

variable "restart_policy" {
  description = "What Docker does when my service exits: no, on-failure, always or unless-stopped"
  type        = string
  default     = "no"
}
