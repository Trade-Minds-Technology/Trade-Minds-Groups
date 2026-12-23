'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/ui';
import type { Division } from '@/content/divisions';
import { stepKeys } from '@/components/stepKeys';
import s from './careers.module.css';

const examples: Record<string, [string,string]> = {
  'sales-growth-mentoring':['Coach sales teams on discovery calls, follow-ups and weekly pipeline reviews.', 'A sales conversation you improved and how you helped the team practise it.'],
  'brand-build':['Research what buyers need, shape brand messaging and connect campaigns to enquiries.', 'A campaign you worked on, the audience you chose and how you measured the response.'],
  recruit:['Clarify a role with a business owner, screen applications and help plan a new hire’s first weeks.', 'A role you helped fill and the criteria you used to assess candidates fairly.'],
  'skill-build':['Design practical workshops, write exercises and help managers reinforce a new skill at work.', 'An exercise you designed and how you checked whether participants used the skill.'],
  technologies:['Map business processes, configure CRM workflows and build tools for day-to-day operations.', 'A workflow you simplified, how you tested it and what the users learned.'],
};

export function CareerTeams({teams}:{teams:Pick<Division,'name'|'icon'|'photo'|'slug'>[]}) {
  const [active,choose]=useState(0);
  const team=teams[active];
  const [work,example]=examples[team.slug];
  return <div className={s.explorer} data-reveal>
    <div className={s.options} role="group" aria-label="Choose a team" onKeyDown={stepKeys}>
      {teams.map((t,i)=><button key={t.slug} type="button" aria-pressed={i===active} aria-controls="team-details" onClick={()=>choose(i)}>
        <Icon name={t.icon}/>{t.name}<Icon name="arrow" size={18}/>
      </button>)}
    </div>
    <div className={s.panel} id="team-details" aria-live="polite" aria-atomic="true">
      <article key={team.slug}>
        <Photo name={team.photo} sizes="(max-width: 980px) 90vw, 26vw"/>
        <div><h3>{team.name}</h3><p>{work}</p><h4>What to share</h4><p>{example}</p>
          <Link className="link" href={'/divisions/'+team.slug}>Explore {team.name}<Icon name="arrow"/></Link>
        </div>
      </article>
    </div>
  </div>;
}
