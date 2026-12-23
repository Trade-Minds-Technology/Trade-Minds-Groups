import {test,expect} from '@playwright/test';

const slugs = ['sales-growth-mentoring','brand-build','recruit','skill-build','technologies'];

test('ONE guides a visitor to a division, business check or coordinated plan',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/solutions/trade-minds-one');
  await page.locator('#one-intro a[href="#business-health"]').click();
  const choices=page.getByRole('group',{name:'Choose your situation'}).getByRole('button');
  const result=page.locator('#next-route');
  await expect(result).toBeInViewport();
  await choices.nth(1).click();
  await expect(result.getByRole('link')).toHaveCount(5);
  for(const slug of slugs)await expect(result.locator('a[href="/divisions/'+slug+'"]')).toBeVisible();
  await choices.nth(1).press('ArrowDown');
  await expect(choices.last()).toHaveAttribute('aria-pressed','true');
  await result.locator('[href="#symptoms"]').click();
  await expect(page.locator('#symptoms input[type=checkbox]').first()).toBeVisible();
  await choices.first().click();
  await result.locator('[href="#capacities"]').click();
  await page.locator('#capacities button').nth(2).click();
  await page.locator('#capacities [href="#transformation"]').click();
  const changes=page.locator('[data-figure="change"]');
  await expect(changes).toBeInViewport();
  await expect(changes.getByRole('button',{name:'Sales'})).toHaveAttribute('aria-pressed','true');
  await changes.getByRole('button',{name:'Owner'}).click();
  await expect(page.locator('#capacities button').nth(2)).toHaveAttribute('aria-pressed','true');
  await changes.getByRole('button',{name:'Marketing'}).click();
  await expect(page.locator('#capacities button').nth(1)).toHaveAttribute('aria-pressed','true');
});

test('Division examples respond to real actions on touch screens',async({browser})=>{
  const context=await browser.newContext({hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
  try {
    const page=await context.newPage();
    for(const [i, slug] of slugs.entries()){
      await page.goto('/divisions/'+slug);
      await page.locator('[data-scene] a[href="#framework"]').tap();
      const diagram=page.locator('[data-division-model]');
      await expect(diagram).toHaveCount(1);
      await diagram.getByRole('button').last().tap();
      await expect(diagram.getByRole('button').last()).toHaveAttribute('aria-pressed','true');
      const example=page.locator('[data-reveal="example"]');
      await page.locator('main a[href="#try-example"]').tap();
      if (i===0){
        await example.getByRole('slider').press('End');
        await expect(example.locator('output')).toContainText('100%');
      } else if(i===1){
        await example.getByRole('button',{name:'Retail buyer'}).tap();
        await expect(example.locator('blockquote')).toContainText('trial batch');
      } else if(i===2){
        await example.getByRole('checkbox').first().tap();
        await expect(example.locator('output')).toContainText('1 of 3');
      } else if(i===3){
        await example.getByRole('button',{name:'Compare scope'}).tap();
        await expect(example).toContainText('clarified the scope');
      } else {
        await example.getByRole('checkbox').tap();
        await expect(example).toContainText('A manager reviews');
      }
      await expect(page.locator('main [id="framework"]')).toHaveCount(1);
      await expect(page.locator('main [id="faq"]')).toHaveCount(1);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
    }
  }finally{await context.close()}
});

for (const width of [390,1440]) {
  test.describe('ONE disclosures at '+width+'px',()=>{
    const touch=width===390;
    test.use({viewport:{width,height:844},hasTouch:touch,reducedMotion:'reduce'});
    test('ONE accordions can be read together and closed independently',async({page})=>{
      await page.goto('/solutions/trade-minds-one');
      const panels=page.locator('main details');
      await expect(panels).toHaveCount(33);
      const summaries=await page.locator('main details > summary').all();
      // DOM order opens parents before their nested disclosures.
      for(const summary of summaries){
        if(touch) await summary.tap();
        else await summary.click();
      }
      await expect(page.locator('main details[open]')).toHaveCount(summaries.length);
      const invalid=await panels.evaluateAll(items=>items.filter(item=>{
        const header=item.querySelector('summary')!.getBoundingClientRect();
        const body=item.querySelector('summary + *')!.getBoundingClientRect();
        return header.height<44 || body.height<1 || body.top<header.bottom-1 ||
          body.left< -1 || body.right>innerWidth+1;
      }).map(item=>item.querySelector('summary')?.textContent));
      expect(invalid).toEqual([]);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
      const phases=page.locator('#roadmap button[aria-controls^="days-"]');
      await expect(phases).toHaveCount(3);
      for(const i of [1,2,0]){
        const phase=phases.nth(i);
        if(touch) await phase.tap();
        else await phase.click();
        await expect(phase).toHaveAttribute('aria-expanded','true');
        await expect(page.locator('#days-'+i)).toBeVisible();
      }
      for(const summary of summaries.reverse()){
        if(touch) await summary.tap();
        else await summary.click();
      }
      await expect(page.locator('main details[open]')).toHaveCount(0);
    });
  });
}
