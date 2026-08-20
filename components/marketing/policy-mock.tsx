export function PolicyMock() {
  return (
    <div className="rounded-2xl bg-[oklch(0.22_0.015_60)] p-6 px-7 font-mono text-[13px] leading-[1.9] text-[oklch(0.85_0.02_80)] shadow-[0_24px_60px_-30px_oklch(0.3_0.03_60/0.6)] overflow-x-auto">
      <div className="mb-2.5 text-[oklch(0.6_0.03_70)]"># policies/production.yaml</div>
      <div>
        <span className="text-mkt-accent">guardrail</span> deploy.production:
      </div>
      <div className="pl-5">
        require: <span className="text-[oklch(0.8_0.1_150)]">owner_review</span>
      </div>
      <div className="pl-5">
        block: <span className="text-[oklch(0.75_0.13_25)]">direct_push, force_merge</span>
      </div>
      <div className="pl-5">
        applies_to: <span className="text-[oklch(0.8_0.08_240)]">[engineers, agents]</span>
      </div>
      <div className="mt-3.5">
        <span className="text-mkt-accent">guardrail</span> data.pii:
      </div>
      <div className="pl-5">
        region: <span className="text-[oklch(0.8_0.1_150)]">eu-west-1</span>
      </div>
      <div className="pl-5">
        deny: <span className="text-[oklch(0.75_0.13_25)]">export, agent_read_raw</span>
      </div>
      <div className="mt-3.5">
        <span className="text-mkt-accent">guardrail</span> agents.session:
      </div>
      <div className="pl-5">
        scope: <span className="text-[oklch(0.8_0.08_240)]">catalog_context</span>
      </div>
      <div className="pl-5">
        audit: <span className="text-[oklch(0.8_0.1_150)]">every_action</span>
      </div>
    </div>
  );
}
