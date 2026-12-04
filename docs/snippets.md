---
title: Snippets
description: Use of shortcuts in your descriptions.
---

> Before you lose your patience, please just allow us to show you the following feature:
> <video autoplay loop muted playsinline width="100%" alt="demonstration of snippet insertion"> <source src="../assets/snippets/snippets-1.mp4" type="video/mp4"></video>
> Cool, right?

## Configuration of shortcut keys (snippets)
<img alt="check the box for Autoupdate snippets" src="../assets/snippets/img_snippets_prefs.png"> 
Go to <span class="function-icon">Prefs</span> and check the box in <span class="cite-page-original">Autoupdate snippets</span>. Click <span class="function-icon">Save preferences</span>.

Stay on this page. Here we do all the configuration.

## Walkthrough

<video id="snippets-preset" muted controls width="100%" poster="../assets/snippets/thumbnail_snippets-preset.png">
  <source src="../assets/snippets/snippets-preset.mp4" type="video/mp4">
</video>

### Predefined sentences
1. Customise and add your own key inside the box <span class="cite-page-original" style="font-weight: 450;">Predefined sentences</span> on the left. Beware: **umlauts (ä, ö, ü) are not supported!**
2. Enter/Edit your predefined sentence on the right **without** the keys (e.g. `r1`). Using placeholders such as `[ ]` or `_` (as in the clip) in their place is still recommended. 
> Note: keys like `r1` or `_temp1` do not work inside a predefined sentence. Unlike in the main text, placeholders inside a predefined sentence will not be replaced with your customised values/text.
3. The predefined sentence is now shown on the left. To use it simply type your customised key inside the main text box in <span class="function-icon">Reaction</span> then hit Space/Tab/Enter.

### Meta information `_metainfo`
This is meant for storing information on reaction conditions such as temperature and reaction time. Any other sort of customisation is also possible.

1. Click <img alt="add meta" class="function-icon-png" src="../assets/snippets/img_snippets_addmeta.png"> on the right and customise your own key *in lower case*.
2. Enter your customised value or text inside the slot on the right of the key. Don't forget your unit (e.g. °C)!
3. To use your key from Meta information: type `_` and your key, e.g. `_temp1`, then hit Space/Tab/Enter inside the main text box.

### Test your configuration and the automatic input of reagents `r`
1. Return to <span class="function-icon">Reaction</span> and scroll to the main text box. On the right side of the main text box you may see the previously configured predefined sentences and meta information. 
2. Inside the text box simply type your customised key of your predefined sentence(s), type `_` and your key of the meta information configured then hit Space/Tab/Enter. For reagents type `r` and the corresponding ID (`1`, `2`, ...) as listed above and hit Space/Tab/Enter. Insertion of the product with `p1` is also possible.
> After the insertion of the snippet (predef. sentences/meta info./reagent) a space is inserted *after the character* where you pressed the key (e.g. inserting "10 mL" right before "in" would give you "10 mLi n"). To avoid this simply add a space before the next word.<br>
> <a href="#snippets-preset" data-video="snippets-preset" data-time="172" class="kl-timestamp">Jump to 02:52</a>
3. To amend the predefined sentences, go back to <span class="function-icon">Prefs</span> ; to amend meta information, change the values/text directly on the right; reagent IDs cannot be modified.
