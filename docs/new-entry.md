---
title: New Entry
description: Start your entry and prepare for the synthesis.
---

## 1. Open your ELN Entry

<video autoplay muted loop playsinline alt="screen recording of opening an ELN entry">
	<source src="../assets/new-entry/new-entry-1.mp4" type="video/mp4">
</video>

1. Click <img alt="Electronic Notebook" class="function-icon-png" src="../assets/new-entry/img_rbf.png"> to open the ELN tab. Click <img alt="Create" class="function-icon-png" src="../assets/new-entry/img_plus.png">.
2. In "Reaction code" enter your initials and assign a customised number code to it (e.g. Max Mustermann first synthesis = "MM001" ). 
> This **"Reaction code"** also refers to the **"Reference"** shown on the top left corner of the ELN entry AND to the **"Product code"** of your product/sample on the sample page. **Once it is created the entry cannot be deleted, and the reaction code cannot be modified.**

To hide the unwanted entries on the overview of ELN simply click <img alt="The Icon with an eye" class="function-icon-png" src="../assets/new-entry/img1_Hide-eye.png"> in `Hide` column on the right. 

## 2. Customise name of entry in 'Title'
<img alt="screenshot of customised title Sandmeyer Reaktion" src="../assets/new-entry/img_new-entry-title1.png"/>
<img alt="screenshot of title on the overview page" src="../assets/new-entry/img_new-entry-title2.png"/>

On the page of the ELN entry enter a title of your choice for the reaction and click <img alt="Save Data" class="function-icon-png" src="../assets/new-entry/img_savedata.png">. From now on your entry would be automatically saved regularly. But it is still strongly recommended to save manually after each amendment!

## 3.  Add your reaction and reagents
<tabs>
  <tab label="Method 1 (recommended)">
    <p><strong>First data entry then chemical equation</strong>: It saves your time from drawing chemical structures.</p>
    <video controls muted poster="../assets/new-entry/thumbnail_new-entry-3-4.png">
      <source src="../assets/new-entry/new-entry-3-4.mp4" type="video/mp4">
    </video>
    <ol style="list-style-type: decimal;">
      <li>The <code>code</code> column itself has search function embedded. You may search with:
        <ol style="list-style-type: upper-alpha;">
          <li>(the first few characters of) the trivial name (e.g. with 'anthran' or in full 'anthranilic acid')</li>
          <li>the chemical formula (e.g. with 'KI', 'HCl').</li>
          <li>the CAS number, look up either on <a href="https://gestis.dguv.de/search">GESTIS</a> (in German) or on <a href="https://scifinder-n.cas.org/">CAS SciFinder</a> (in English, login with <i>name@uni-jena.de</i> required).</li>
          <li style="padding-bottom: 0.65rem">the product code of a product you synthesized before.</li>
        </ol></li>
        <li>Hit Enter to search. In the pop-up window click the chemical of choice once to select. Usually the fields in <code>Name</code>, <code>mf</code> (molecular formula), <code>mw</code> (molecular weight) and <code>density</code> are automatically filled up. Nevertheless for some molecules, of which relatively little literature is currently available, manual input might be required.</li>
        <li>Click the <svg role="img" aria-label="Hexagon icon on the right" style="margin: 0; width: 1.5em; height: 1.5em; vertical-align: top;" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><polygon points="150,10 280,85 280,215 150,290 20,215 20,85" fill="none" stroke="#000" stroke-width="10" stroke-linejoin="round"/></svg> to add the molecules into your chemical editor. Use the Lasso Pointer Tool <img alt="Left 5th Key" class="function-icon-png" src="../assets/chemical-editor/img_chemicaleditor_left_5.png"> in the toolbar (lasso as shown in video or hold Alt and drag for rectangular selection or double click a bond or an atom of the molecule) to rearrange the components in the chemical equation. Products stand on the right of the reaction arrow and are labelled with a watermark such as 'P1'.</li>
        <li>Use the Cleanup Button <img alt="Clean Up Tool" class="function-icon-png" src="../assets/chemical-editor/img_chemicaleditor_left_3.png"> to clean up the equation. </li>
    </ol>
  </tab>
  <tab label="Method 2">
    <p><strong>First chemical equation then data entry</strong>: <a href="../reaction-scheme">Click here</a> for more information about the <i>OpenChemLib</i> chemical editor.</p>
    <blockquote>
        For those who are just looking for a Copy & Paste: <br>
        <img alt="5th Key" class="function-icon-png" src="../assets/chemical-editor/img_chemicaleditor_tr_5.png"> then <img alt="2nd Key" class="function-icon-png" src="../assets/chemical-editor/img_chemicaleditor_tr_2.png"> (left: reactant; right: product): across <strong>different</strong> entries.<br>
        <img alt="6th Key" class="function-icon-png" src="../assets/chemical-editor/img_chemicaleditor_tr_6.png">: <strong>within the same editor</strong><br>
        Or use the Lasso Pointer Tool <img alt="Left 5th Key" class="function-icon-png" src="../assets/chemical-editor/img_chemicaleditor_left_5.png"> to select the target molecule, hold Shift and drag the molecule to create a copy <br>
    </blockquote>
    <ol style="list-style-type: decimal;">
      <li>Draw each chemical structure you need inside the chemical editor, or paste your chemical equation from e.g. ChemDraw or ChemSketch (if nothing happens, try "copy as SMILES" :) )</li>
      <li>Repeat Step 1 to 2 in <strong>Method 1</strong>.</li>
    </ol>
  </tab>
</tabs>

## 4. Calculation of the amounts of reagents required (*Ansatzberechnung*)
> *The following instructions mainly target OC2-Praktikum.*

<video controls muted poster="../assets/new-entry/thumbnail_new-entry-5.png">
	<source src="../assets/new-entry/new-entry-5.mp4" type="video/mp4">
</video>

1. If necessary, amend the purity and density.
> Possible units for purity: `%`, molar `M` (mmoles/mL), millimolar `mM` and loading `L` (mmoles/g)
2. Enter the required amount of `mmoles` or `ml` or `g` of the reactants according to your script (*Versuchsanleitung*) and press 'Enter' to confirm. Cells in `g`, `ml`, `mmoles` and `equiv` would be automatically updated. If not, usually it is due to missing information on density or the material is a solid under standard conditions. Sometimes manual input might be required. Left click the next cell to continue.
> Alternatively, instead of clicking, press Enter, then Tab or Shift+Tab to activate next cell for entry.
3. Make sure you have the <span class="cite-page-original">Linked</span> checkbox on the right side checked. 
> The <span class="cite-page-original">Theoretical yield</span> of products on the right is calculated based on the starting materials with 1 equiv.
4. Fill in the desired yielding of your product (e.g. in `g` 10 for liquid or 5 for solid compounds). The amount of reactants required would then be automatically updated.
> To delete and redo entries in `g`, `ml` and `mmoles` press Delete inside the cell in `equiv`.
5. Determine the kind of your reagents (starting materials, reactants...)
> For solvents and wash solvents it is advised to set the `equiv` to 1.
6. Click <img alt="Save Data" class="function-icon-png" src="../assets/new-entry/img_savedata.png"> to save.

## 5. GHS Pictograms, H- and P-statements 

<video controls muted poster="../assets/new-entry/thumbnail_new-entry-8.png">
	<source src="../assets/new-entry/new-entry-8.mp4" type="video/mp4">
</video>

1. Go to <span class="function-icon">Prefs</span> at the top of the page.
2. Check the box in <span class="cite-page-original">Lookup for safety information</span> and <span class="cite-page-original">Save Preference</span>. Return to <span class="function-icon">Reaction</span> at the top of the page.
3. Click through the cells in `Hazard Pictograms` to activate the lookup function. Symbols of `i` and <svg role="img" aria-label="hazard symbol" style="margin: 0; vertical-align: middle;" width="30" height="30" viewBox="0 0 680 600" xmlns="http://www.w3.org/2000/svg"><polygon points="340,60 560,480 120,480" fill="none" stroke="#222" stroke-width="20" stroke-linejoin="round"/><rect x="327" y="200" width="26" height="150" rx="6" fill="#222"/><circle cx="340" cy="410" r="18" fill="#222"/></svg> appear automatically. 
4. Click <svg role="img" aria-label="hazard symbol" style="margin: 0; vertical-align: middle;" width="30" height="30" viewBox="0 0 680 600" xmlns="http://www.w3.org/2000/svg"><polygon points="340,60 560,480 120,480" fill="none" stroke="#222" stroke-width="20" stroke-linejoin="round"/><rect x="327" y="200" width="26" height="150" rx="6" fill="#222"/><circle cx="340" cy="410" r="18" fill="#222"/></svg> in each row to add the corresponding GHS labels. Manual editing (e.g. '6' for GHS 6 pictogram) is also possible.
5. By clicking the information symbol `i` you may browse through the hazard and precaution statements (*H- & P-Sätze*) retrieved from PubChem. In the <span class="cite-page-original">Experimental</span> tab you can find useful information on the chemical such as the boiling and melting points.

## 6. Change status of the entry
<video loop autoplay muted playsinline>
	<source src="../assets/new-entry/new-entry-9.mp4" type="video/mp4">
</video>

Change the status of your ELN entry by clicking one of the buttons or customise your own label. Click <img alt="Save Data" class="function-icon-png" src="../assets/new-entry/img_savedata.png"> afterwards. The history of changes cannot be modified.

> Now your ELN is ready to use!
