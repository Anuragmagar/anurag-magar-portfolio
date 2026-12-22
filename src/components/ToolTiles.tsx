import { toolGroups, type ToolKey } from '../data/portfolio';
import autocadLogo from '../assets/tools/autocad.png';
import revitLogo from '../assets/tools/revit.png';
import sketchupLogo from '../assets/tools/sketchup.svg';
import civil3dLogo from '../assets/tools/civil3d.svg';
import rhinoLogo from '../assets/tools/rhino.jpg';
import arcgisLogo from '../assets/tools/arcgis.png';
import qgisLogo from '../assets/tools/qgis.png';
import hecrasLogo from '../assets/tools/hecras.png';
import hechmsLogo from '../assets/tools/hechms.png';
import etabsLogo from '../assets/tools/etabs.png';
import sapLogo from '../assets/tools/sap.png';
import wordLogo from '../assets/tools/word.png';
import excelLogo from '../assets/tools/excel.svg';
import pythonLogo from '../assets/tools/python.svg';
import latexLogo from '../assets/tools/latex.svg';
import javascriptLogo from '../assets/tools/javascript.png';
import reactLogo from '../assets/tools/react.png';
import nextjsLogo from '../assets/tools/next.jpg';
import phpLogo from '../assets/tools/php.jpg';
import laravelLogo from '../assets/tools/laravel.png';
import flutterLogo from '../assets/tools/flutter.jpg';
import planswiftLogo from '../assets/tools/planswift.png';
import bluebeamLogo from '../assets/tools/bluebeam revu.jpg';

const toolLogos: Record<ToolKey, string> = {
  autocad: autocadLogo,
  revit: revitLogo,
  sketchup: sketchupLogo,
  civil3d: civil3dLogo,
  rhino: rhinoLogo,
  arcgis: arcgisLogo,
  qgis: qgisLogo,
  hecras: hecrasLogo,
  hechms: hechmsLogo,
  etabs: etabsLogo,
  sap: sapLogo,
  word: wordLogo,
  excel: excelLogo,
  python: pythonLogo,
  latex: latexLogo,
  javascript: javascriptLogo,
  react: reactLogo,
  nextjs: nextjsLogo,
  php: phpLogo,
  laravel: laravelLogo,
  flutter: flutterLogo,
  planswift: planswiftLogo,
  bluebeam: bluebeamLogo,
};

export function ToolGroups() {
  return (
    <div className="tool-groups tool-groups--about">
      {toolGroups.map((group) => (
        <div className="tool-group" key={group.title}>
          <span className="tool-group__title">{group.title}</span>
          <ul className="tool-group__list" aria-label={group.title}>
            {group.items.map((item) => (
              <li className="tool-chip" key={item.key} title={item.name}>
                <span className={`tool-tile tool-tile--${item.key}`} aria-hidden="true">
                  <img src={toolLogos[item.key]} alt={item.name} draggable={false} decoding="async" />
                </span>
                <span className="tool-chip__tooltip" role="tooltip">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
