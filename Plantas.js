
import React, { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, Alert } from 'react-native';
import { NavigationBar } from 'expo-navigation-bar';

import Inicio from './telas/Inicio';
import Catalogo from './telas/Catalogo';
import Pesquisa from './telas/Pesquisa';
import Cuidados from './telas/Cuidados';
import Favoritas from './telas/Favoritas';
import Detalhes from './telas/Detalhes';
import Menu from './componentes/Menu';
import { plantasIniciais } from './dados/plantas';
import { estilos } from './styles/Estilos';

import {
  iniciarBanco,
  listarFavoritasBanco,
  salvarFavoritaBanco,
  removerFavoritaBanco
} from './banco/banco';

export default function Plantas() {
  const [aba, setAba] = useState('Início');
  const [selecionada, setSelecionada] = useState(null);
  const [favoritas, setFavoritas] = useState([]);

  useEffect(() => {
    async function prepararAplicativo() {
      try {
        await iniciarBanco();
        const salvas = await listarFavoritasBanco();
        setFavoritas(salvas);
      } catch (erro) {
        console.warn(
          'Não foi possível iniciar o banco de dados:',
          erro
        );
      }
    }

    prepararAplicativo();
  }, []);

  function abrirDetalhes(planta) {
    setSelecionada(planta);
  }

  async function alternarFavorita(planta) {
    const jaExiste = favoritas.some(
      (item) => String(item.id) === String(planta.id)
    );

    if (jaExiste) {
      setFavoritas((atuais) =>
        atuais.filter(
          (item) => String(item.id) !== String(planta.id)
        )
      );
    } else {
      setFavoritas((atuais) => [...atuais, planta]);
    }

    try {
      if (jaExiste) {
        await removerFavoritaBanco(planta.id);
      } else {
        await salvarFavoritaBanco(planta);
      }
    } catch (erro) {
      console.warn(
        'Não foi possível salvar a alteração das favoritas:',
        erro
      );

      Alert.alert(
        'Aviso',
        'A alteração aparece nesta sessão, mas não foi possível salvá-la permanentemente no aparelho.'
      );
    }
  }

  function voltar() {
    setSelecionada(null);
  }

  function renderizarAba() {
    if (selecionada) {
      return (
        <Detalhes
          planta={selecionada}
          voltar={voltar}
          favorita={favoritas.some(
            (item) =>
              String(item.id) === String(selecionada.id)
          )}
          alternarFavorita={() =>
            alternarFavorita(selecionada)
          }
        />
      );
    }

    const propriedades = {
      abrirDetalhes,
      favoritas,
      alternarFavorita
    };

    switch (aba) {
      case 'Plantas':
        return <Catalogo {...propriedades} />;

      case 'Pesquisar':
        return <Pesquisa {...propriedades} />;

      case 'Cuidados':
        return <Cuidados />;

      case 'Favoritas':
        return (
          <Favoritas
            {...propriedades}
            plantas={favoritas}
          />
        );

      default:
        return (
          <Inicio
            {...propriedades}
            plantas={plantasIniciais}
            irPara={setAba}
          />
        );
    }
  }

  return (
    <SafeAreaView style={estilos.aplicativo}>
      <NavigationBar hidden />

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F3F8F1"
      />
      {renderizarAba()}
      {!selecionada && (
        <Menu
          aba={aba}
          mudarAba={setAba}
        />
      )}
    </SafeAreaView>
  );
}
