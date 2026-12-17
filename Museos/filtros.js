// Declaraciones iniciales
//array para select múltiple
const filtros = {
  inicio: null,
  fin: null,
  nacionalidad: [],
  residencia: null,
  motivo: null,
  lengua: [],
  frecuencia: null,
  estudios: null
};
const selects = ['residencia', 'motivo', 'frecuencia', 'estudios'];
let pendingSearch = null;

function updateListado(){
  // Actualiza los labels 
  for(const [k,v] of Object.entries(filtros)){
    const lbl = $('#lbl_'+k);
    lbl.empty();

    // si el filtro es arreglo -> chips con 'x'
    if(Array.isArray(v)){
      if(v.length > 0){
        v.forEach((item, idx)=>{
          const chip = $('<span class="chip-inline"></span>').text(item);
          const x = $('<span class="x">×</span>').on('click',()=>{
            filtros[k].splice(idx,1);
            updateListado(); load();
          });
          chip.append(x);
          lbl.append(chip);
        });
      } else {
        lbl.text('—');
      }
      continue;
    }

    // valor simple
    if(v){
      const chip = $('<span class="chip-inline"></span>').text(v);
      const x = $('<span class="x">×</span>').on('click',()=>{
        filtros[k]=null; applyStateToUI(); load();
      });
      chip.append(x);
      lbl.append(chip);
    }else{
      lbl.text('—');
    }
  }
}

function applyStateToUI(){
  $('#f_inicio').val(filtros.inicio||'');
  $('#f_fin').val(filtros.fin||'');
  for(const s of selects){ $('#'+s).val(filtros[s]||''); }
  updateListado();
}

function bindInputs(){
  $('#f_inicio').on('change',e=>{filtros.inicio=e.target.value;updateListado();});
  $('#f_fin').on('change',e=>{filtros.fin=e.target.value;updateListado();});

  $('.reset-date').on('click',function(){
    const target=$(this).data('target');
    $('#'+target).val('');
    filtros[target==='f_inicio'?'inicio':'fin']=null;
    updateListado(); load();
  });

  for(const s of selects){
    $('#'+s).on('change',e=>{
      filtros[s]=e.target.value||null;
      updateListado();
    });
  }

  $('#lengua').on('change',e=>{
    const val=e.target.value;
    if(val && !filtros.lengua.includes(val)){
      filtros.lengua.push(val);
    }
    $('#lengua').val('');
    updateListado();
  });

  $('#nacionalidad').on('change',e=>{
    const val=e.target.value;
    if(val && !filtros.nacionalidad.includes(val)){
      filtros.nacionalidad.push(val);
    }
    $('#nacionalidad').val('');
    updateListado();
  });

  $('#btn_limpiar').on('click',()=>{
    for(const k in filtros){
      filtros[k]= (k==='lengua' || k==='nacionalidad') ? [] : null;
    }
    applyStateToUI(); load();
  });

  $('#btn_buscar').on('click',()=> load());

  $('.tab').on('click',function(){
    // habilitar ambas pestañas
    $('.tab').removeClass('active');
    $(this).addClass('active');
    $('.tabcontent').removeClass('active');
    $('#tab_'+$(this).data('tab')).addClass('active');
  });
}

function fillSelect(id,items){
  const sel=$('#'+id).empty();
  sel.append($('<option>').val('').text('Añadir '+sel.prev('label').text().replace(':','')));
  items.forEach(v=> sel.append($('<option>').val(v).text(v)));
}

function requestData(body){
  return $.ajax({url:'loadData.php',type:'POST',contentType:'application/json; charset=utf-8',dataType:'json',data:JSON.stringify(body)});
}

function loadOptions(){
  $('#estado_opciones').prop('hidden',true);
  const calls=[
    requestData({mode:'options',field:'nacionalidad'}),
    requestData({mode:'options',field:'residencia'}),
    requestData({mode:'options',field:'motivo'}),
    requestData({mode:'options',field:'lengua'}),
    requestData({mode:'options',field:'frecuencia'}),
    requestData({mode:'options',field:'estudios'})
  ];
  Promise.all(calls).then(([nac,res,mot,len,fre,est])=>{
    fillSelect('nacionalidad',nac.items);
    fillSelect('residencia',res.items);
    fillSelect('motivo',mot.items);
    fillSelect('lengua',len.items);
    fillSelect('frecuencia',fre.items);
    fillSelect('estudios',est.items);
    applyStateToUI();
  }).catch(()=>{
    $('#estado_opciones').text('No se pudieron cargar las opciones de los filtros.').prop('hidden',false);
  });
}

function renderRibbon(d){
  $('#totales').text(d.totales);
  $('#nacionales').text(d.nacionales);
  $('#extranjeros').text(d.extranjeros);
  $('#lengua_top').text(d.lengua_top);
  $('#motivo_top').text(d.motivo_top);
}

function renderTabla(rows){
  const tb=$('#tabla tbody').empty();
  rows.forEach(r=>{
    const tr = $('<tr>');
    [r.sexo,r.edad,r.residencia,r.nacionalidad,r.escolaridad,r.estado_escolar,
      r.primera_leng,r.segunda_leng,r.frecuencia_visita,r.motivo,r.medio_transporte,
      r.tiempo_traslado,r.tipo_grupo,r.tamano_grupo,r.menores_grupo].forEach(v=>{
      tr.append($('<td>').text(v ?? '—'));
    });
    tb.append(tr);
  });
}

function renderTablaPais(rows){
  const tb = $('#tabla_pais tbody').empty();
  rows.forEach(r=>{
    const tr = $('<tr>');
    [r.pais,r.residentes,r.visitantes,r.primer_lengua,r.segunda_lengua].forEach(v=>{
      tr.append($('<td>').text(v ?? '—'));
    });
    tb.append(tr);
  });
}

function load(){
  if(pendingSearch){ pendingSearch.abort(); }
  const estado = $('#estado_busqueda');
  if(filtros.inicio && filtros.fin && filtros.inicio>filtros.fin){
    estado.text('La fecha de inicio debe ser anterior o igual a la fecha de fin.').prop('hidden',false);
    return;
  }
  estado.text('Cargando datos…').prop('hidden',false);
  renderRibbon({totales:'—',nacionales:'—',extranjeros:'—',lengua_top:'—',motivo_top:'—'});
  renderTabla([]);
  renderTablaPais([]);
  const body={mode:'search',filtros};
  const req = requestData(body);
  pendingSearch = req;
  req.done(resp=>{
    renderRibbon(resp.resumen);
    renderTabla(resp.visitas||[]);
    renderTablaPais(resp.pais||[]);
    estado.text('No se encontraron visitas.').prop('hidden',(resp.visitas||[]).length>0);
  }).fail((xhr,status)=>{
    if(status==='abort'){ return; }
    estado.text('No se pudieron consultar los datos. Verifica la conexión o los filtros.').prop('hidden',false);
  }).always(()=>{
    if(pendingSearch===req){ pendingSearch=null; }
  });
}

$(function(){
  bindInputs();
  loadOptions();
  applyStateToUI();
  load();
});
