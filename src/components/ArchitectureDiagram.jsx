// Simplified diagram of the "AWS Three-Tier Web Application" project.
// Every component drawn here is listed in the project's resume entry.
// Colours come from the theme tokens, so it follows light and dark mode.

const step = (delay) => ({ animationDelay: `${delay}s` });

export default function ArchitectureDiagram() {
  return (
    <figure className="m-0">
      <div className="blueprint-grid rounded-lg border border-line p-4 sm:p-6">
        <svg
          viewBox="0 0 420 578"
          role="img"
          aria-labelledby="arch-title arch-desc"
          className="h-auto w-full"
        >
          <title id="arch-title">AWS three-tier architecture</title>
          <desc id="arch-desc">
            Traffic flows from the internet through an Internet Gateway to an
            Application Load Balancer, then to an EC2 application server in a
            private subnet with an AMI and Auto Scaling Group, then to an Amazon
            RDS MySQL database in DB subnets. Security Groups control traffic
            between tiers. CloudWatch and SNS provide monitoring and
            notifications.
          </desc>
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" className="fill-accent" />
            </marker>
          </defs>

          {/* Internet */}
          <g className="step" style={step(0.1)}>
            <rect x="150" y="8" width="120" height="30" rx="15" className="fill-surface stroke-line" strokeWidth="1.2" />
            <text x="210" y="28" textAnchor="middle" fontSize="13" className="fill-fg font-mono">Internet</text>
          </g>

          {/* VPC boundary */}
          <g className="step" style={step(0.25)}>
            <rect x="16" y="76" width="388" height="426" rx="10" fill="none" strokeDasharray="6 4" strokeWidth="1.4" className="stroke-accent" />
            <text x="30" y="100" fontSize="12" className="fill-accent font-mono">VPC</text>
            <text x="30" y="490" fontSize="10.5" className="fill-muted font-mono">Route tables, NAT Gateway, multiple Availability Zones</text>
          </g>

          {/* Internet -> Internet Gateway */}
          <g className="step" style={step(0.4)}>
            <line x1="210" y1="38" x2="210" y2="62" strokeWidth="1.6" className="stroke-accent" markerEnd="url(#arch-arrow)" />
            <rect x="140" y="62" width="140" height="28" rx="6" className="fill-surface stroke-accent" strokeWidth="1.2" />
            <text x="210" y="80" textAnchor="middle" fontSize="12" className="fill-fg font-mono">Internet Gateway</text>
            <line x1="210" y1="90" x2="210" y2="122" strokeWidth="1.6" className="stroke-accent" markerEnd="url(#arch-arrow)" />
          </g>

          {/* Tier 1: load balancer */}
          <g className="step" style={step(0.6)}>
            <rect x="36" y="122" width="348" height="78" rx="8" className="fill-surface stroke-accent" strokeWidth="1.4" />
            <text x="52" y="148" fontSize="14" fontWeight="600" className="fill-fg font-sans">Application Load Balancer</text>
            <text x="52" y="172" fontSize="12" className="fill-muted font-sans">Target Group, traffic distribution</text>
          </g>

          {/* ALB -> app */}
          <g className="step" style={step(0.8)}>
            <line x1="210" y1="200" x2="210" y2="236" strokeWidth="1.6" className="stroke-accent" markerEnd="url(#arch-arrow)" />
            <text x="222" y="222" fontSize="10.5" className="fill-muted font-mono">Security Group</text>
          </g>

          {/* Tier 2: application server */}
          <g className="step" style={step(1.0)}>
            <rect x="36" y="236" width="348" height="132" rx="8" className="fill-surface stroke-accent" strokeWidth="1.4" />
            <text x="52" y="262" fontSize="14" fontWeight="600" className="fill-fg font-sans">EC2 application server</text>
            <text x="52" y="284" fontSize="12" className="fill-muted font-sans">Private subnet</text>
            <text x="52" y="304" fontSize="12" className="fill-muted font-sans">WordPress, Apache HTTPD, PHP</text>
            <text x="52" y="324" fontSize="12" className="fill-muted font-sans">AMI and Auto Scaling Group</text>
            <text x="52" y="346" fontSize="12" className="fill-muted font-sans">IAM role: AmazonSSMManagedInstanceCore</text>
          </g>

          {/* app -> database */}
          <g className="step" style={step(1.2)}>
            <line x1="210" y1="368" x2="210" y2="404" strokeWidth="1.6" className="stroke-accent" markerEnd="url(#arch-arrow)" />
            <text x="222" y="390" fontSize="10.5" className="fill-muted font-mono">Security Group</text>
          </g>

          {/* Tier 3: database */}
          <g className="step" style={step(1.4)}>
            <rect x="36" y="404" width="348" height="68" rx="8" className="fill-surface stroke-accent" strokeWidth="1.4" />
            <text x="52" y="430" fontSize="14" fontWeight="600" className="fill-fg font-sans">Amazon RDS for MySQL</text>
            <text x="52" y="452" fontSize="12" className="fill-muted font-sans">DB subnets</text>
          </g>

          {/* Monitoring */}
          <g className="step" style={step(1.6)}>
            <line x1="210" y1="502" x2="210" y2="522" strokeWidth="1.4" strokeDasharray="4 3" className="stroke-muted" />
            <rect x="100" y="522" width="220" height="48" rx="8" strokeDasharray="4 3" className="fill-surface stroke-muted" strokeWidth="1.4" />
            <text x="210" y="542" textAnchor="middle" fontSize="13" fontWeight="600" className="fill-fg font-sans">CloudWatch and SNS</text>
            <text x="210" y="559" textAnchor="middle" fontSize="11" className="fill-muted font-sans">Monitoring and notifications</text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        Simplified view of my AWS Three-Tier Web Application project.{' '}
        <a
          href="#three-tier"
          className="text-accent underline underline-offset-4 hover:no-underline"
        >
          Read the details
        </a>
      </figcaption>
    </figure>
  );
}
